using System;
using System.IO;
using System.Linq;
using UnityEditor;
using UnityEditor.Build.Reporting;
using UnityEditor.SceneManagement;
using UnityEngine;
using UnityEngine.SceneManagement;

class RingImporter : AssetPostprocessor {
    void OnPreprocessModel() {
        if(!assetPath.StartsWith("Assets/Resources/Art/"))return;
        var imp=(ModelImporter)assetImporter;
        imp.importCameras=false;imp.importLights=false;imp.importAnimation=true;
        imp.useFileScale=true;imp.globalScale=1;imp.optimizeGameObjects=false;
        imp.materialImportMode=ModelImporterMaterialImportMode.ImportStandard;
        if(assetPath.EndsWith("Cage.fbx")||assetPath.EndsWith("Bay.fbx"))return;
        imp.animationType=ModelImporterAnimationType.Human;
        imp.avatarSetup=ModelImporterAvatarSetup.CreateFromThisModel;
        var d=imp.humanDescription;
        d.human=RingPresenter.Order.Select(id=>new HumanBone {
            humanName=HumanTrait.BoneName[(int)Enum.Parse(typeof(HumanBodyBones),id)],
            boneName=id,limit=new HumanLimit{useDefaultValues=true}
        }).ToArray();
        d.upperArmTwist=d.lowerArmTwist=d.upperLegTwist=d.lowerLegTwist=.5f;
        d.armStretch=d.legStretch=.05f;
        imp.humanDescription=d;
    }
    void OnPreprocessTexture() {
        if(!assetPath.StartsWith("Assets/Resources/Art/"))return;
        string id=Path.GetFileNameWithoutExtension(assetPath);
        var imp=(TextureImporter)assetImporter;
        if(id=="Thread"||id=="Leather"||id=="Pad")imp.textureType=TextureImporterType.NormalMap;
        imp.mipmapEnabled=true;imp.wrapMode=TextureWrapMode.Repeat;
    }
}
public static class RingBuild {
    const string PathToScene="Assets/Scenes/Ring.unity";
    [MenuItem("Shadow Ring/Assemble and validate")]
    public static void Assemble() {
        foreach(var k in RingPresenter.Names)
            AssetDatabase.ImportAsset("Assets/Resources/Art/"+k+".fbx",ImportAssetOptions.ForceUpdate);
        var scene=EditorSceneManager.OpenScene(PathToScene,OpenSceneMode.Single);
        var ring=UnityEngine.Object.FindFirstObjectByType<RingPresenter>();
        if (!ring) throw new InvalidOperationException("Scene has no RingPresenter");
        ring.Assemble();
        foreach(var id in RingPresenter.Names.Take(3)){
            var animator=ring.transform.Find(id).GetComponentInChildren<Animator>();
            if(!animator||!animator.avatar||!animator.avatar.isValid||!animator.avatar.isHuman)
                throw new InvalidOperationException("Check FBX > Rig > Configure for "+id);
            foreach(var key in RingPresenter.Order)
                if(!animator.GetBoneTransform((HumanBodyBones)Enum.Parse(typeof(HumanBodyBones),key)))
                    throw new InvalidOperationException(id+" unmapped bone: "+key);
        }
        EditorSceneManager.SaveScene(scene,PathToScene);
        EditorBuildSettings.scenes=new[]{new EditorBuildSettingsScene(PathToScene,true)};
    }
    [MenuItem("Shadow Ring/Web build")]
    public static void Web() {
        Assemble();
        PlayerSettings.companyName="Independent";
        PlayerSettings.productName="ShadowRing";
        PlayerSettings.WebGL.compressionFormat=WebGLCompressionFormat.Disabled;
        PlayerSettings.WebGL.decompressionFallback=false;
        PlayerSettings.WebGL.dataCaching=false;
        var report=BuildPipeline.BuildPlayer(new[]{PathToScene},"Build/Web",BuildTarget.WebGL,BuildOptions.None);
        if(report.summary.result!=BuildResult.Succeeded)
            throw new InvalidOperationException(report.summary.result.ToString());
    }
}
