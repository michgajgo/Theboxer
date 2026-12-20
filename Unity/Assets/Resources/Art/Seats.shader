Shader "ShadowRing/Seats" {
 SubShader { Pass {
 Cull Off
 CGPROGRAM
 #pragma vertex vert
 #pragma fragment frag
 #include "UnityCG.cginc"
 struct data {float4 vertex:POSITION;float4 color:COLOR;float2 uv:TEXCOORD0;};
 struct payload {float4 clip:SV_POSITION;half3 tint:COLOR;};
 float _Clock, _Cheer;
 payload vert(data v) {
    payload p;
    float4 pos=mul(unity_ObjectToWorld,v.vertex);
    float phase=v.uv.x*73.+unity_ObjectToWorld[0][0]*7.+unity_ObjectToWorld[0][2]*3.;
    float n=sin(phase+_Clock*(1.57+v.uv.x));
    float seed=sin(phase*17.);
    float cheer=_Cheer*(.5+.5*seed);
    if(v.uv.x>0.&&v.uv.x<1.){
       float hand=v.uv.y;
       float clap=sin(phase+_Clock*(9.+4.*v.uv.x));
       float pump=sin(phase*3.+_Clock*(4.+2.*v.uv.x));
       float3 offset=0;
       if(abs(hand)>.5)offset=float3(-sign(hand)*.062*pump,-.036*(1.-pump),.084*pump);
       else if(abs(hand)>.1)offset=float3(-sign(hand)*(.029-.043*clap),.014*clap,.022*clap);
       pos.xyz+=mul((float3x3)unity_ObjectToWorld,offset);
       pos.y+=.022*n+.123*seed+cheer*(.16+.072*sin(phase+_Clock*7.));
       pos.x+=.032*n;
    }
    p.tint=v.color.rgb*(v.color.r>.75?1.:.46+.12*seed+cheer*.27);
    p.clip=mul(UNITY_MATRIX_VP,pos);
    return p;
 }
 half4 frag(payload p):SV_Target {return half4(p.tint,1.);}
 ENDCG
 } }
}
