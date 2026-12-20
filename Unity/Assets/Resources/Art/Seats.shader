Shader "ShadowRing/Seats" {
 SubShader { Pass {
 Cull Off
 CGPROGRAM
 #pragma vertex vert
 #pragma fragment frag
 #include "UnityCG.cginc"
 struct data {float4 vertex:POSITION;float4 color:COLOR;float2 uv:TEXCOORD0;};
 struct payload {float4 clip:SV_POSITION;half3 tint:COLOR;};
 payload vert(data v) {
    payload p;
    float4 pos=mul(unity_ObjectToWorld,v.vertex);
    float n=sin(v.uv.x*74.+_Time.y*2.+unity_ObjectToWorld[0][2]);
    if(v.uv.x>0.&&v.uv.x<1.)pos.y+=.035*n;
    p.tint=v.color.rgb*(v.color.r>.75?1.:.43+.12*n);
    p.clip=mul(UNITY_MATRIX_VP,pos);
    return p;
 }
 half4 frag(payload p):SV_Target {return half4(p.tint,1.);}
 ENDCG
 } }
}
