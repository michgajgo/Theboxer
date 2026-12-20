using System;
using System.Collections.Generic;
using UnityEngine;
using UnityEngine.Scripting;
using UnityEngine.Rendering;

[Preserve]
public sealed class RingPresenter : MonoBehaviour
{
    [Serializable] public class Frame {
        public int sequence;
        public float time, fov, cheer;
        public Vector3 eye, target;
        public Pose[] actors;
    }
    [Serializable] public class Pose { public Vector3 hip; public Quaternion[] rotations; }
    public static readonly string[] Order = {
        "Hips","Spine","Chest","Neck","Head",
        "LeftShoulder","LeftUpperArm","LeftLowerArm","LeftHand",
        "LeftUpperLeg","LeftLowerLeg","LeftFoot",
        "RightShoulder","RightUpperArm","RightLowerArm","RightHand",
        "RightUpperLeg","RightLowerLeg","RightFoot"
    };
    public static readonly string[] Names = {"South","North","Official","Cage"};
    public Camera lens;
    readonly Transform[,] joints = new Transform[3,19];
    readonly Quaternion[,] rest = new Quaternion[3,19];
    int sequence;
    Frame current;
    Material deck;
    float reaction;
#if UNITY_EDITOR
    string[] review;
    int lastReview = -1;
#endif
    bool first = true;
    Vector3 aim;
    public static Transform FindBone(Transform root, string id) {
        foreach (Transform bone in root.GetComponentsInChildren<Transform>(true))
            if (bone.name == id) return bone;
        return null;
    }

    public void Assemble() {
        RenderSettings.ambientMode = AmbientMode.Flat;
        RenderSettings.ambientLight = new Color(.28f,.29f,.32f);
        if (!lens) {
            var cameraObject = new GameObject("Shoulder Camera");
            lens = cameraObject.AddComponent<Camera>();
            lens.clearFlags = CameraClearFlags.SolidColor;
            lens.backgroundColor = Color.black;
            lens.nearClipPlane=.024f; lens.farClipPlane=32; lens.fieldOfView=49;
            lens.transform.position = new Vector3(-.88f,1.84f,1.7f);
            lens.transform.LookAt(new Vector3(0,1.35f,-.3f));
        }
        for (int i=0;i<Names.Length;i++) {
            if (transform.Find(Names[i])) continue;
            var asset=Resources.Load<GameObject>("Art/"+Names[i]);
            if (!asset) throw new InvalidOperationException(Names[i]+" import failed");
            var instance=Instantiate(asset,transform,false);
            instance.name=Names[i];
        }
        lens.farClipPlane=64;
        if (!transform.Find("Grandstand")) {
            var bay=Resources.Load<GameObject>("Art/Bay");
            if(!bay)throw new InvalidOperationException("Bay import failed");
            var group=new GameObject("Grandstand");
            group.transform.SetParent(transform,false);
            var crowd=new Material(Resources.Load<Shader>("Art/Seats"));
            for (int k=0;k<16;k++) {
                var section=Instantiate(bay,group.transform,false);
                section.transform.localRotation=Quaternion.Euler(0,k*22.5f,0)*section.transform.localRotation;
                foreach(var r in section.GetComponentsInChildren<Renderer>())r.sharedMaterial=crowd;
            }
        }
        if (!transform.Find("Overhead 1")) {
            for(int j=0;j<3;j++){
                var lightObject=new GameObject("Overhead "+(j+1));
                lightObject.transform.SetParent(transform);
                var lamp=lightObject.AddComponent<Light>(); lamp.type=LightType.Point;
                lamp.range=7;lamp.intensity=j==0?3.25f:2.3f;
                lamp.color=j==1?new Color(.76f,.85f,1):new Color(1,.91f,.81f);
                lamp.transform.position=j==0?new Vector3(1,4.3f,1.2f):j==1?new Vector3(-1.7f,3.7f,-1.7f):new Vector3(-1.1f,4.3f,1.1f);
            }
        }
    }
    void Awake() {
        Assemble();
        Application.targetFrameRate=60;
        QualitySettings.pixelLightCount=3;
        for(int i=0;i<Names.Length;i++) {
            var model=transform.Find(Names[i]);
            foreach (var r in model.GetComponentsInChildren<Renderer>()) {
                if(r is SkinnedMeshRenderer sm)sm.updateWhenOffscreen=true;
                foreach(var mat in r.materials) Surface(mat);
            }
            if(i==3)continue;
            var animator=model.GetComponentInChildren<Animator>();
            if(!animator||!animator.isHuman||!animator.avatar.isValid)
                throw new InvalidOperationException("Humanoid Avatar required: "+model.name);
            for(int k=0;k<Order.Length;k++){
                var bone=animator.GetBoneTransform((HumanBodyBones)Enum.Parse(typeof(HumanBodyBones),Order[k]));
                if(!bone)throw new InvalidOperationException(Order[k]+" is not mapped");
                joints[i,k]=bone; rest[i,k]=bone.rotation;
            }
            // The host is the sole simulation clock. Avoid Mecanim overwriting the IK.
            animator.enabled=false;
        }
        deck=new Material(Resources.Load<Shader>("Art/Seats"));
        foreach(var r in transform.Find("Grandstand").GetComponentsInChildren<Renderer>())r.sharedMaterial=deck;
        lens.enabled=false;
#if UNITY_EDITOR
        var path=System.IO.Path.Combine(Application.dataPath,"Editor","Review.txt");
        if(System.IO.File.Exists(path)) review=System.IO.File.ReadAllLines(path);
#endif
    }
    static void Surface(Material mat) {
        string id=mat.name.Split(' ')[0];
        if(id.EndsWith("Skin"))mat.SetFloat("_Glossiness",.44f);
        if(id.EndsWith("Trunks")||id.EndsWith("Top"))mat.SetFloat("_Glossiness",.23f);
        if(id=="Fence"){
            mat.mainTexture=Resources.Load<Texture2D>("Art/Wire");
            mat.SetFloat("_Mode",1); mat.SetFloat("_Cutoff",.36f);
            mat.EnableKeyword("_ALPHATEST_ON");mat.renderQueue=2450;
            mat.SetFloat("_Metallic",.36f);
        }
        if(id=="Canvas"){
            mat.mainTexture=Resources.Load<Texture2D>("Art/Canvas");
            mat.color=Color.white;mat.SetFloat("_Glossiness",.18f);
        }
        if(id.EndsWith("Glove")||id=="Post"||id=="Canvas"){
            mat.SetTexture("_BumpMap",Resources.Load<Texture2D>("Art/"+(id=="Post"?"Pad":id=="Canvas"?"Thread":"Leather")));
            mat.SetFloat("_BumpScale",.35f);mat.EnableKeyword("_NORMALMAP");
        }
    }
    [Preserve] public void Receive(string json) {
        Frame f=JsonUtility.FromJson<Frame>(json);
        if(f==null||f.sequence<=sequence||f.actors?.Length!=3)return;
        for(int i=0;i<3;i++)if(f.actors[i].rotations?.Length!=Order.Length)return;
        current=f;sequence=f.sequence;
    }
    static Vector3 Position(Vector3 p)=>new Vector3(-p.x,p.y,p.z);
    void LateUpdate() {
#if UNITY_EDITOR
        // Play Mode checks deformations without requiring a browser connection.
        if(review!=null && review.Length>0) {
            int index=Mathf.FloorToInt(Time.timeSinceLevelLoad*24)%review.Length;
            if(index!=lastReview){
                if(index<lastReview){sequence=0;first=true;reaction=0;}
                Receive(review[index]);lastReview=index;
            }
        }
#endif
        if(current==null)return;
        reaction=Mathf.Lerp(reaction,current.cheer,1-Mathf.Exp(-Time.unscaledDeltaTime*(current.cheer>reaction?6f:1.7f)));
        deck.SetFloat("_Clock",current.time);
        deck.SetFloat("_Cheer",reaction);
        lens.enabled=true;
        for(int i=0;i<3;i++){
            var pose=current.actors[i];
            joints[i,0].position=Position(pose.hip);
            for(int j=0;j<Order.Length;j++){
                var q=pose.rotations[j];
                joints[i,j].rotation=new Quaternion(q.x,-q.y,-q.z,q.w)*rest[i,j];
            }
        }
        float mix=first?1:1-Mathf.Exp(-7.8f*Time.unscaledDeltaTime);
        lens.transform.position=Vector3.Lerp(lens.transform.position,Position(current.eye),mix);
        aim=Vector3.Lerp(aim,Position(current.target),mix);
        lens.transform.LookAt(aim);
        lens.fieldOfView=Mathf.Lerp(lens.fieldOfView,current.fov,mix); first=false;
    }
}
