#version 300 es
precision highp float;
precision highp int;

uniform float u_active;
layout(location = 0) out vec4 _idris_fragColor;

void main() {
  float _idris_t0 = 0.0;
  for (int _idris_t0_index = 0; _idris_t0_index < 4 && float(_idris_t0_index) < u_active; ++_idris_t0_index) {
    float _idris_t1 = (float(_idris_t0_index) + 1.0);
    float _idris_t2 = (_idris_t0 + float(_idris_t0_index));
    _idris_t0 = _idris_t2;
  }
  vec4 _idris_t3 = vec4(_idris_t0, _idris_t0, _idris_t0, 1.0);
  _idris_fragColor = _idris_t3;
}

