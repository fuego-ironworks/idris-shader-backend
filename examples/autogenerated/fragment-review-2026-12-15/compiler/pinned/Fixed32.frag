#version 300 es
precision highp float;
precision highp int;

in vec2 v_ndc;
uniform vec2 u_resolution;
uniform int u_zero_count;
uniform int u_pole_count;
uniform vec2 u_zero_positions[32];
uniform vec2 u_pole_positions[32];
uniform vec2 u_remote_pole_positions[24];
uniform vec2 u_holomorphic_coefficients[5];
uniform int u_divisor_count;
uniform vec3 u_divisor_factors[96];
uniform float u_zoom;
uniform int u_placement_kind;
uniform int u_numeric_output;
uniform vec2 u_numeric_point;
uniform int u_field_mode;
uniform int u_series_count;
uniform vec4 u_series[33];
uniform int u_paused;
layout(location = 0) out vec4 _idris_fragColor;

void main() {
  vec2 _idris_t0 = vec2(1.0, 1.0);
  vec2 _idris_t1 = (_idris_t0 + v_ndc);
  vec2 _idris_t2 = (0.5 * _idris_t1);
  float _idris_t3 = _idris_t2.x;
  float _idris_t4 = u_resolution.x;
  float _idris_t5 = (_idris_t3 * _idris_t4);
  float _idris_t6 = floor(_idris_t5);
  float _idris_t7 = (_idris_t6 + 0.5);
  float _idris_t8 = _idris_t2.y;
  float _idris_t9 = u_resolution.y;
  float _idris_t10 = (_idris_t8 * _idris_t9);
  float _idris_t11 = floor(_idris_t10);
  float _idris_t12 = (_idris_t11 + 0.5);
  vec2 _idris_t13 = vec2(_idris_t7, _idris_t12);
  float _idris_t16 = min(_idris_t4, _idris_t9);
  float _idris_t17 = (0.42 * _idris_t16);
  float _idris_t18 = (_idris_t17 * u_zoom);
  float _idris_t19 = (1.0 / _idris_t18);
  vec2 _idris_t20 = (0.5 * u_resolution);
  vec2 _idris_t21 = (_idris_t13 - _idris_t20);
  vec2 _idris_t22 = (_idris_t19 * _idris_t21);
  float _idris_t23 = float(u_numeric_output);
  bool _idris_t24 = (_idris_t23 == 4.0);
  bool _idris_t26;
  if (_idris_t24) {
    _idris_t26 = false;
  } else {
    bool _idris_t27 = (_idris_t23 > 0.0);
    _idris_t26 = _idris_t27;
  }
  bool _idris_t29 = (_idris_t23 == 1.0);
  bool _idris_t31 = (_idris_t23 == 3.0);
  vec2 _idris_t33 = (_idris_t26 ? u_numeric_point : _idris_t22);
  float _idris_t34 = float(u_divisor_count);
  vec3 _idris_t35 = vec3(0.0, 0.0, 0.0);
  vec3 _idris_t36 = _idris_t35;
  for (int _idris_t36_index = 0; _idris_t36_index < 96 && float(_idris_t36_index) < _idris_t34; ++_idris_t36_index) {
    vec3 _idris_t37 = u_divisor_factors[int(float(_idris_t36_index))];
    float _idris_t38 = _idris_t37.x;
    float _idris_t39 = _idris_t37.y;
    vec2 _idris_t40 = vec2(_idris_t38, _idris_t39);
    vec2 _idris_t41 = (_idris_t33 - _idris_t40);
    float _idris_t46 = _idris_t41.x;
    float _idris_t47 = abs(_idris_t46);
    float _idris_t52 = _idris_t41.y;
    float _idris_t53 = abs(_idris_t52);
    float _idris_t54 = min(_idris_t47, _idris_t53);
    float _idris_t67 = max(_idris_t47, _idris_t53);
    bool _idris_t68 = (_idris_t67 > 0.0);
    float _idris_t83 = (_idris_t68 ? _idris_t67 : 1.0);
    float _idris_t84 = (_idris_t54 / _idris_t83);
    float _idris_t114 = _idris_t37.z;
    float _idris_t131 = (_idris_t68 ? 0.0 : _idris_t114);
    float _idris_t132 = (_idris_t84 * _idris_t84);
    float _idris_t133 = (1.0 - _idris_t132);
    float _idris_t134 = (0.0012749174970199104 * _idris_t132);
    float _idris_t135 = (_idris_t134 - 0.007228494741331712);
    float _idris_t136 = (_idris_t135 * _idris_t132);
    float _idris_t137 = (_idris_t136 + 0.019259870761957436);
    float _idris_t138 = (_idris_t137 * _idris_t132);
    float _idris_t139 = (_idris_t138 - 0.033754392723686716);
    float _idris_t140 = (_idris_t139 * _idris_t132);
    float _idris_t141 = (_idris_t140 + 0.047223604046767446);
    float _idris_t142 = (_idris_t141 * _idris_t132);
    float _idris_t143 = (_idris_t142 - 0.06117875757637405);
    float _idris_t144 = (_idris_t143 * _idris_t132);
    float _idris_t145 = (_idris_t144 + 0.08123062555267777);
    float _idris_t146 = (_idris_t145 * _idris_t132);
    float _idris_t147 = (_idris_t146 - 0.11873011472427665);
    float _idris_t148 = (_idris_t147 * _idris_t132);
    float _idris_t149 = (_idris_t148 + 0.214601828118056);
    float _idris_t150 = (_idris_t133 * _idris_t149);
    float _idris_t151 = (0.7853981633974483 + _idris_t150);
    float _idris_t152 = (_idris_t84 * _idris_t151);
    bool _idris_t157 = (_idris_t47 < _idris_t53);
    float _idris_t159 = (1.5707963267948966 - _idris_t152);
    float _idris_t160 = (_idris_t157 ? _idris_t159 : _idris_t152);
    bool _idris_t162 = (_idris_t46 < 0.0);
    float _idris_t164 = (3.141592653589793 - _idris_t160);
    float _idris_t165 = (_idris_t162 ? _idris_t164 : _idris_t160);
    bool _idris_t167 = (_idris_t52 < 0.0);
    float _idris_t169 = (-_idris_t165);
    float _idris_t170 = (_idris_t167 ? _idris_t169 : _idris_t165);
    float _idris_t171 = log(_idris_t83);
    float _idris_t173 = (1.0 + _idris_t132);
    float _idris_t174 = log(_idris_t173);
    float _idris_t175 = (0.5 * _idris_t174);
    float _idris_t176 = (_idris_t171 + _idris_t175);
    float _idris_t177 = (_idris_t114 * _idris_t170);
    float _idris_t178 = (_idris_t114 * _idris_t176);
    vec3 _idris_t179 = vec3(_idris_t177, _idris_t178, _idris_t131);
    vec3 _idris_t180 = (_idris_t36 + _idris_t179);
    float _idris_t181 = (float(_idris_t36_index) + 1.0);
    _idris_t36 = _idris_t180;
  }
  float _idris_t182 = float(u_field_mode);
  float _idris_t183 = (1.0 / 3.0);
  vec2 _idris_t184 = (_idris_t183 * _idris_t33);
  bool _idris_t185 = (_idris_t182 == 2.0);
  vec4 _idris_t187;
  if (_idris_t185) {
    vec4 _idris_t192 = vec4(0.0, 0.0, 0.0, 0.0);
    vec4 _idris_t193 = _idris_t192;
    for (int _idris_t193_index = 0; _idris_t193_index < 33 && float(_idris_t193_index) < 33.0; ++_idris_t193_index) {
      vec4 _idris_t194 = u_series[int(float(_idris_t193_index))];
      float _idris_t195 = _idris_t193.x;
      float _idris_t196 = _idris_t193.y;
      vec2 _idris_t197 = vec2(_idris_t195, _idris_t196);
      float _idris_t198 = _idris_t197.x;
      float _idris_t199 = _idris_t184.x;
      float _idris_t200 = (_idris_t198 * _idris_t199);
      float _idris_t201 = _idris_t197.y;
      float _idris_t202 = _idris_t184.y;
      float _idris_t203 = (_idris_t201 * _idris_t202);
      float _idris_t204 = (_idris_t200 - _idris_t203);
      float _idris_t207 = (_idris_t198 * _idris_t202);
      float _idris_t210 = (_idris_t201 * _idris_t199);
      float _idris_t211 = (_idris_t207 + _idris_t210);
      vec2 _idris_t212 = vec2(_idris_t204, _idris_t211);
      float _idris_t213 = _idris_t193.z;
      float _idris_t214 = _idris_t193.w;
      vec2 _idris_t215 = vec2(_idris_t213, _idris_t214);
      float _idris_t216 = _idris_t215.x;
      float _idris_t218 = (_idris_t216 * _idris_t199);
      float _idris_t219 = _idris_t215.y;
      float _idris_t221 = (_idris_t219 * _idris_t202);
      float _idris_t222 = (_idris_t218 - _idris_t221);
      float _idris_t225 = (_idris_t216 * _idris_t202);
      float _idris_t228 = (_idris_t219 * _idris_t199);
      float _idris_t229 = (_idris_t225 + _idris_t228);
      vec2 _idris_t230 = vec2(_idris_t222, _idris_t229);
      float _idris_t231 = _idris_t212.x;
      float _idris_t232 = _idris_t212.y;
      float _idris_t233 = _idris_t230.x;
      float _idris_t234 = _idris_t230.y;
      vec4 _idris_t235 = vec4(_idris_t231, _idris_t232, _idris_t233, _idris_t234);
      vec4 _idris_t236 = (_idris_t235 + _idris_t194);
      float _idris_t237 = (float(_idris_t193_index) + 1.0);
      _idris_t193 = _idris_t236;
    }
    float _idris_t238 = _idris_t193.x;
    float _idris_t239 = _idris_t193.y;
    vec2 _idris_t240 = vec2(_idris_t238, _idris_t239);
    vec3 _idris_t241 = vec3(0.0, 0.0, 1.0);
    float _idris_t242 = _idris_t241.x;
    float _idris_t243 = _idris_t241.y;
    vec2 _idris_t244 = vec2(_idris_t242, _idris_t243);
    vec2 _idris_t245 = (_idris_t240 - _idris_t244);
    float _idris_t250 = _idris_t245.x;
    float _idris_t251 = abs(_idris_t250);
    float _idris_t256 = _idris_t245.y;
    float _idris_t257 = abs(_idris_t256);
    float _idris_t258 = min(_idris_t251, _idris_t257);
    float _idris_t271 = max(_idris_t251, _idris_t257);
    bool _idris_t272 = (_idris_t271 > 0.0);
    float _idris_t287 = (_idris_t272 ? _idris_t271 : 1.0);
    float _idris_t288 = (_idris_t258 / _idris_t287);
    float _idris_t318 = _idris_t241.z;
    float _idris_t335 = (_idris_t272 ? 0.0 : _idris_t318);
    float _idris_t336 = (_idris_t288 * _idris_t288);
    float _idris_t337 = (1.0 - _idris_t336);
    float _idris_t338 = (0.0012749174970199104 * _idris_t336);
    float _idris_t339 = (_idris_t338 - 0.007228494741331712);
    float _idris_t340 = (_idris_t339 * _idris_t336);
    float _idris_t341 = (_idris_t340 + 0.019259870761957436);
    float _idris_t342 = (_idris_t341 * _idris_t336);
    float _idris_t343 = (_idris_t342 - 0.033754392723686716);
    float _idris_t344 = (_idris_t343 * _idris_t336);
    float _idris_t345 = (_idris_t344 + 0.047223604046767446);
    float _idris_t346 = (_idris_t345 * _idris_t336);
    float _idris_t347 = (_idris_t346 - 0.06117875757637405);
    float _idris_t348 = (_idris_t347 * _idris_t336);
    float _idris_t349 = (_idris_t348 + 0.08123062555267777);
    float _idris_t350 = (_idris_t349 * _idris_t336);
    float _idris_t351 = (_idris_t350 - 0.11873011472427665);
    float _idris_t352 = (_idris_t351 * _idris_t336);
    float _idris_t353 = (_idris_t352 + 0.214601828118056);
    float _idris_t354 = (_idris_t337 * _idris_t353);
    float _idris_t355 = (0.7853981633974483 + _idris_t354);
    float _idris_t356 = (_idris_t288 * _idris_t355);
    bool _idris_t361 = (_idris_t251 < _idris_t257);
    float _idris_t363 = (1.5707963267948966 - _idris_t356);
    float _idris_t364 = (_idris_t361 ? _idris_t363 : _idris_t356);
    bool _idris_t366 = (_idris_t250 < 0.0);
    float _idris_t368 = (3.141592653589793 - _idris_t364);
    float _idris_t369 = (_idris_t366 ? _idris_t368 : _idris_t364);
    bool _idris_t371 = (_idris_t256 < 0.0);
    float _idris_t373 = (-_idris_t369);
    float _idris_t374 = (_idris_t371 ? _idris_t373 : _idris_t369);
    float _idris_t375 = log(_idris_t287);
    float _idris_t377 = (1.0 + _idris_t336);
    float _idris_t378 = log(_idris_t377);
    float _idris_t379 = (0.5 * _idris_t378);
    float _idris_t380 = (_idris_t375 + _idris_t379);
    float _idris_t381 = (_idris_t318 * _idris_t374);
    float _idris_t382 = (_idris_t318 * _idris_t380);
    vec3 _idris_t383 = vec3(_idris_t381, _idris_t382, _idris_t335);
    float _idris_t384 = _idris_t193.z;
    float _idris_t385 = _idris_t193.w;
    vec2 _idris_t386 = vec2(_idris_t384, _idris_t385);
    float _idris_t387 = (-1.0);
    vec3 _idris_t388 = vec3(0.0, 0.0, _idris_t387);
    float _idris_t389 = _idris_t388.x;
    float _idris_t390 = _idris_t388.y;
    vec2 _idris_t391 = vec2(_idris_t389, _idris_t390);
    vec2 _idris_t392 = (_idris_t386 - _idris_t391);
    float _idris_t397 = _idris_t392.x;
    float _idris_t398 = abs(_idris_t397);
    float _idris_t403 = _idris_t392.y;
    float _idris_t404 = abs(_idris_t403);
    float _idris_t405 = min(_idris_t398, _idris_t404);
    float _idris_t418 = max(_idris_t398, _idris_t404);
    bool _idris_t419 = (_idris_t418 > 0.0);
    float _idris_t434 = (_idris_t419 ? _idris_t418 : 1.0);
    float _idris_t435 = (_idris_t405 / _idris_t434);
    float _idris_t465 = _idris_t388.z;
    float _idris_t482 = (_idris_t419 ? 0.0 : _idris_t465);
    float _idris_t483 = (_idris_t435 * _idris_t435);
    float _idris_t484 = (1.0 - _idris_t483);
    float _idris_t485 = (0.0012749174970199104 * _idris_t483);
    float _idris_t486 = (_idris_t485 - 0.007228494741331712);
    float _idris_t487 = (_idris_t486 * _idris_t483);
    float _idris_t488 = (_idris_t487 + 0.019259870761957436);
    float _idris_t489 = (_idris_t488 * _idris_t483);
    float _idris_t490 = (_idris_t489 - 0.033754392723686716);
    float _idris_t491 = (_idris_t490 * _idris_t483);
    float _idris_t492 = (_idris_t491 + 0.047223604046767446);
    float _idris_t493 = (_idris_t492 * _idris_t483);
    float _idris_t494 = (_idris_t493 - 0.06117875757637405);
    float _idris_t495 = (_idris_t494 * _idris_t483);
    float _idris_t496 = (_idris_t495 + 0.08123062555267777);
    float _idris_t497 = (_idris_t496 * _idris_t483);
    float _idris_t498 = (_idris_t497 - 0.11873011472427665);
    float _idris_t499 = (_idris_t498 * _idris_t483);
    float _idris_t500 = (_idris_t499 + 0.214601828118056);
    float _idris_t501 = (_idris_t484 * _idris_t500);
    float _idris_t502 = (0.7853981633974483 + _idris_t501);
    float _idris_t503 = (_idris_t435 * _idris_t502);
    bool _idris_t508 = (_idris_t398 < _idris_t404);
    float _idris_t510 = (1.5707963267948966 - _idris_t503);
    float _idris_t511 = (_idris_t508 ? _idris_t510 : _idris_t503);
    bool _idris_t513 = (_idris_t397 < 0.0);
    float _idris_t515 = (3.141592653589793 - _idris_t511);
    float _idris_t516 = (_idris_t513 ? _idris_t515 : _idris_t511);
    bool _idris_t518 = (_idris_t403 < 0.0);
    float _idris_t520 = (-_idris_t516);
    float _idris_t521 = (_idris_t518 ? _idris_t520 : _idris_t516);
    float _idris_t522 = log(_idris_t434);
    float _idris_t524 = (1.0 + _idris_t483);
    float _idris_t525 = log(_idris_t524);
    float _idris_t526 = (0.5 * _idris_t525);
    float _idris_t527 = (_idris_t522 + _idris_t526);
    float _idris_t528 = (_idris_t465 * _idris_t521);
    float _idris_t529 = (_idris_t465 * _idris_t527);
    vec3 _idris_t530 = vec3(_idris_t528, _idris_t529, _idris_t482);
    float _idris_t531 = _idris_t383.z;
    float _idris_t532 = _idris_t530.z;
    float _idris_t533 = (_idris_t531 + _idris_t532);
    vec3 _idris_t534 = (_idris_t383 + _idris_t530);
    vec3 _idris_t535 = (_idris_t36 + _idris_t534);
    float _idris_t538 = (_idris_t531 * _idris_t532);
    bool _idris_t539 = (_idris_t538 < 0.0);
    float _idris_t541 = (_idris_t539 ? 0.0 : 1.0);
    float _idris_t542 = _idris_t36.z;
    float _idris_t543 = (_idris_t542 * _idris_t533);
    bool _idris_t544 = (_idris_t543 < 0.0);
    vec4 _idris_t546;
    if (_idris_t544) {
      float _idris_t551 = (33.0 - 1.0);
      vec4 _idris_t553 = _idris_t192;
      for (int _idris_t553_index = 0; _idris_t553_index < 33 && float(_idris_t553_index) < _idris_t551; ++_idris_t553_index) {
        float _idris_t554 = (_idris_t551 - float(_idris_t553_index));
        float _idris_t555 = (_idris_t554 / 3.0);
        vec4 _idris_t556 = u_series[int(float(_idris_t553_index))];
        vec4 _idris_t557 = (_idris_t555 * _idris_t556);
        float _idris_t558 = _idris_t553.x;
        float _idris_t559 = _idris_t553.y;
        vec2 _idris_t560 = vec2(_idris_t558, _idris_t559);
        float _idris_t561 = _idris_t560.x;
        float _idris_t562 = _idris_t184.x;
        float _idris_t563 = (_idris_t561 * _idris_t562);
        float _idris_t564 = _idris_t560.y;
        float _idris_t565 = _idris_t184.y;
        float _idris_t566 = (_idris_t564 * _idris_t565);
        float _idris_t567 = (_idris_t563 - _idris_t566);
        float _idris_t570 = (_idris_t561 * _idris_t565);
        float _idris_t573 = (_idris_t564 * _idris_t562);
        float _idris_t574 = (_idris_t570 + _idris_t573);
        vec2 _idris_t575 = vec2(_idris_t567, _idris_t574);
        float _idris_t576 = _idris_t553.z;
        float _idris_t577 = _idris_t553.w;
        vec2 _idris_t578 = vec2(_idris_t576, _idris_t577);
        float _idris_t579 = _idris_t578.x;
        float _idris_t581 = (_idris_t579 * _idris_t562);
        float _idris_t582 = _idris_t578.y;
        float _idris_t584 = (_idris_t582 * _idris_t565);
        float _idris_t585 = (_idris_t581 - _idris_t584);
        float _idris_t588 = (_idris_t579 * _idris_t565);
        float _idris_t591 = (_idris_t582 * _idris_t562);
        float _idris_t592 = (_idris_t588 + _idris_t591);
        vec2 _idris_t593 = vec2(_idris_t585, _idris_t592);
        float _idris_t594 = _idris_t575.x;
        float _idris_t595 = _idris_t575.y;
        float _idris_t596 = _idris_t593.x;
        float _idris_t597 = _idris_t593.y;
        vec4 _idris_t598 = vec4(_idris_t594, _idris_t595, _idris_t596, _idris_t597);
        vec4 _idris_t599 = (_idris_t598 + _idris_t557);
        float _idris_t600 = (float(_idris_t553_index) + 1.0);
        _idris_t553 = _idris_t599;
      }
      bool _idris_t601 = (_idris_t533 > 0.0);
      vec2 _idris_t603;
      if (_idris_t601) {
        float _idris_t607 = _idris_t553.x;
        float _idris_t608 = _idris_t553.y;
        vec2 _idris_t609 = vec2(_idris_t607, _idris_t608);
        _idris_t603 = _idris_t609;
      } else {
        float _idris_t604 = _idris_t553.z;
        float _idris_t605 = _idris_t553.w;
        vec2 _idris_t606 = vec2(_idris_t604, _idris_t605);
        _idris_t603 = _idris_t606;
      }
      vec3 _idris_t610 = vec3(0.0, 0.0, _idris_t533);
      float _idris_t611 = _idris_t610.x;
      float _idris_t612 = _idris_t610.y;
      vec2 _idris_t613 = vec2(_idris_t611, _idris_t612);
      vec2 _idris_t614 = (_idris_t603 - _idris_t613);
      float _idris_t619 = _idris_t614.x;
      float _idris_t620 = abs(_idris_t619);
      float _idris_t625 = _idris_t614.y;
      float _idris_t626 = abs(_idris_t625);
      float _idris_t627 = min(_idris_t620, _idris_t626);
      float _idris_t640 = max(_idris_t620, _idris_t626);
      bool _idris_t641 = (_idris_t640 > 0.0);
      float _idris_t656 = (_idris_t641 ? _idris_t640 : 1.0);
      float _idris_t657 = (_idris_t627 / _idris_t656);
      float _idris_t687 = _idris_t610.z;
      float _idris_t704 = (_idris_t641 ? 0.0 : _idris_t687);
      float _idris_t705 = (_idris_t657 * _idris_t657);
      float _idris_t706 = (1.0 - _idris_t705);
      float _idris_t707 = (0.0012749174970199104 * _idris_t705);
      float _idris_t708 = (_idris_t707 - 0.007228494741331712);
      float _idris_t709 = (_idris_t708 * _idris_t705);
      float _idris_t710 = (_idris_t709 + 0.019259870761957436);
      float _idris_t711 = (_idris_t710 * _idris_t705);
      float _idris_t712 = (_idris_t711 - 0.033754392723686716);
      float _idris_t713 = (_idris_t712 * _idris_t705);
      float _idris_t714 = (_idris_t713 + 0.047223604046767446);
      float _idris_t715 = (_idris_t714 * _idris_t705);
      float _idris_t716 = (_idris_t715 - 0.06117875757637405);
      float _idris_t717 = (_idris_t716 * _idris_t705);
      float _idris_t718 = (_idris_t717 + 0.08123062555267777);
      float _idris_t719 = (_idris_t718 * _idris_t705);
      float _idris_t720 = (_idris_t719 - 0.11873011472427665);
      float _idris_t721 = (_idris_t720 * _idris_t705);
      float _idris_t722 = (_idris_t721 + 0.214601828118056);
      float _idris_t723 = (_idris_t706 * _idris_t722);
      float _idris_t724 = (0.7853981633974483 + _idris_t723);
      float _idris_t725 = (_idris_t657 * _idris_t724);
      bool _idris_t730 = (_idris_t620 < _idris_t626);
      float _idris_t732 = (1.5707963267948966 - _idris_t725);
      float _idris_t733 = (_idris_t730 ? _idris_t732 : _idris_t725);
      bool _idris_t735 = (_idris_t619 < 0.0);
      float _idris_t737 = (3.141592653589793 - _idris_t733);
      float _idris_t738 = (_idris_t735 ? _idris_t737 : _idris_t733);
      bool _idris_t740 = (_idris_t625 < 0.0);
      float _idris_t742 = (-_idris_t738);
      float _idris_t743 = (_idris_t740 ? _idris_t742 : _idris_t738);
      float _idris_t744 = log(_idris_t656);
      float _idris_t746 = (1.0 + _idris_t705);
      float _idris_t747 = log(_idris_t746);
      float _idris_t748 = (0.5 * _idris_t747);
      float _idris_t749 = (_idris_t744 + _idris_t748);
      float _idris_t750 = (_idris_t687 * _idris_t743);
      float _idris_t751 = (_idris_t687 * _idris_t749);
      vec3 _idris_t752 = vec3(_idris_t750, _idris_t751, _idris_t704);
      float _idris_t753 = _idris_t535.x;
      float _idris_t754 = _idris_t752.x;
      float _idris_t755 = (_idris_t753 + _idris_t754);
      float _idris_t756 = _idris_t535.y;
      float _idris_t757 = _idris_t752.y;
      float _idris_t758 = (_idris_t756 + _idris_t757);
      float _idris_t759 = _idris_t535.z;
      float _idris_t760 = _idris_t752.z;
      bool _idris_t761 = (_idris_t760 == 0.0);
      float _idris_t763 = (_idris_t761 ? _idris_t541 : 0.0);
      vec4 _idris_t764 = vec4(_idris_t755, _idris_t758, _idris_t759, _idris_t763);
      _idris_t546 = _idris_t764;
    } else {
      float _idris_t547 = _idris_t535.x;
      float _idris_t548 = _idris_t535.y;
      float _idris_t549 = _idris_t535.z;
      vec4 _idris_t550 = vec4(_idris_t547, _idris_t548, _idris_t549, _idris_t541);
      _idris_t546 = _idris_t550;
    }
    _idris_t187 = _idris_t546;
  } else {
    float _idris_t188 = _idris_t36.x;
    float _idris_t189 = _idris_t36.y;
    float _idris_t190 = _idris_t36.z;
    vec4 _idris_t191 = vec4(_idris_t188, _idris_t189, _idris_t190, 1.0);
    _idris_t187 = _idris_t191;
  }
  float _idris_t765 = _idris_t187.x;
  float _idris_t766 = _idris_t187.y;
  float _idris_t767 = _idris_t187.z;
  vec3 _idris_t768 = vec3(_idris_t765, _idris_t766, _idris_t767);
  bool _idris_t769 = (_idris_t182 == 1.0);
  vec2 _idris_t771;
  if (_idris_t769) {
    vec2 _idris_t862 = vec2(0.0, 0.0);
    vec2 _idris_t863 = _idris_t862;
    for (int _idris_t863_index = 0; _idris_t863_index < 33 && float(_idris_t863_index) < 33.0; ++_idris_t863_index) {
      vec4 _idris_t864 = u_series[int(float(_idris_t863_index))];
      float _idris_t865 = _idris_t863.x;
      float _idris_t866 = _idris_t184.x;
      float _idris_t867 = (_idris_t865 * _idris_t866);
      float _idris_t868 = _idris_t863.y;
      float _idris_t869 = _idris_t184.y;
      float _idris_t870 = (_idris_t868 * _idris_t869);
      float _idris_t871 = (_idris_t867 - _idris_t870);
      float _idris_t874 = (_idris_t865 * _idris_t869);
      float _idris_t877 = (_idris_t868 * _idris_t866);
      float _idris_t878 = (_idris_t874 + _idris_t877);
      vec2 _idris_t879 = vec2(_idris_t871, _idris_t878);
      float _idris_t880 = _idris_t864.x;
      float _idris_t881 = _idris_t864.y;
      vec2 _idris_t882 = vec2(_idris_t880, _idris_t881);
      vec2 _idris_t883 = (_idris_t879 + _idris_t882);
      float _idris_t884 = (float(_idris_t863_index) + 1.0);
      _idris_t863 = _idris_t883;
    }
    _idris_t771 = _idris_t863;
  } else {
    vec2 _idris_t774;
    if (_idris_t185) {
      vec2 _idris_t861 = vec2(0.0, 0.0);
      _idris_t774 = _idris_t861;
    } else {
      vec2 _idris_t777 = u_holomorphic_coefficients[int(0.0)];
      vec2 _idris_t778 = u_holomorphic_coefficients[int(1.0)];
      vec2 _idris_t779 = u_holomorphic_coefficients[int(2.0)];
      vec2 _idris_t780 = u_holomorphic_coefficients[int(3.0)];
      vec2 _idris_t781 = u_holomorphic_coefficients[int(4.0)];
      float _idris_t782 = _idris_t184.x;
      float _idris_t783 = _idris_t781.x;
      float _idris_t784 = (_idris_t782 * _idris_t783);
      float _idris_t785 = _idris_t184.y;
      float _idris_t786 = _idris_t781.y;
      float _idris_t787 = (_idris_t785 * _idris_t786);
      float _idris_t788 = (_idris_t784 - _idris_t787);
      float _idris_t791 = (_idris_t782 * _idris_t786);
      float _idris_t794 = (_idris_t785 * _idris_t783);
      float _idris_t795 = (_idris_t791 + _idris_t794);
      vec2 _idris_t796 = vec2(_idris_t788, _idris_t795);
      vec2 _idris_t797 = (_idris_t780 + _idris_t796);
      float _idris_t799 = _idris_t797.x;
      float _idris_t800 = (_idris_t782 * _idris_t799);
      float _idris_t802 = _idris_t797.y;
      float _idris_t803 = (_idris_t785 * _idris_t802);
      float _idris_t804 = (_idris_t800 - _idris_t803);
      float _idris_t807 = (_idris_t782 * _idris_t802);
      float _idris_t810 = (_idris_t785 * _idris_t799);
      float _idris_t811 = (_idris_t807 + _idris_t810);
      vec2 _idris_t812 = vec2(_idris_t804, _idris_t811);
      vec2 _idris_t813 = (_idris_t779 + _idris_t812);
      float _idris_t815 = _idris_t813.x;
      float _idris_t816 = (_idris_t782 * _idris_t815);
      float _idris_t818 = _idris_t813.y;
      float _idris_t819 = (_idris_t785 * _idris_t818);
      float _idris_t820 = (_idris_t816 - _idris_t819);
      float _idris_t823 = (_idris_t782 * _idris_t818);
      float _idris_t826 = (_idris_t785 * _idris_t815);
      float _idris_t827 = (_idris_t823 + _idris_t826);
      vec2 _idris_t828 = vec2(_idris_t820, _idris_t827);
      vec2 _idris_t829 = (_idris_t778 + _idris_t828);
      float _idris_t831 = _idris_t829.x;
      float _idris_t832 = (_idris_t782 * _idris_t831);
      float _idris_t834 = _idris_t829.y;
      float _idris_t835 = (_idris_t785 * _idris_t834);
      float _idris_t836 = (_idris_t832 - _idris_t835);
      float _idris_t839 = (_idris_t782 * _idris_t834);
      float _idris_t842 = (_idris_t785 * _idris_t831);
      float _idris_t843 = (_idris_t839 + _idris_t842);
      vec2 _idris_t844 = vec2(_idris_t836, _idris_t843);
      vec2 _idris_t845 = (_idris_t777 + _idris_t844);
      float _idris_t847 = _idris_t845.x;
      float _idris_t848 = (_idris_t782 * _idris_t847);
      float _idris_t850 = _idris_t845.y;
      float _idris_t851 = (_idris_t785 * _idris_t850);
      float _idris_t852 = (_idris_t848 - _idris_t851);
      float _idris_t855 = (_idris_t782 * _idris_t850);
      float _idris_t858 = (_idris_t785 * _idris_t847);
      float _idris_t859 = (_idris_t855 + _idris_t858);
      vec2 _idris_t860 = vec2(_idris_t852, _idris_t859);
      _idris_t774 = _idris_t860;
    }
    _idris_t771 = _idris_t774;
  }
  float _idris_t885 = _idris_t771.y;
  float _idris_t887 = (_idris_t885 / 6.283185307179586);
  float _idris_t888 = floor(_idris_t887);
  float _idris_t889 = (6.283185307179586 * _idris_t888);
  float _idris_t890 = (_idris_t885 - _idris_t889);
  float _idris_t891 = _idris_t771.x;
  float _idris_t893 = (_idris_t891 / 2.302585092994046);
  float _idris_t894 = floor(_idris_t893);
  float _idris_t895 = (2.302585092994046 * _idris_t894);
  float _idris_t896 = (_idris_t891 - _idris_t895);
  float _idris_t897 = _idris_t768.x;
  float _idris_t898 = (_idris_t890 + _idris_t897);
  float _idris_t899 = _idris_t768.y;
  float _idris_t900 = (_idris_t896 + _idris_t899);
  vec2 _idris_t901 = vec2(_idris_t898, _idris_t900);
  float _idris_t902 = _idris_t901.x;
  float _idris_t903 = _idris_t901.y;
  float _idris_t904 = (_idris_t902 / 6.283185307179586);
  float _idris_t905 = floor(_idris_t904);
  float _idris_t906 = (_idris_t904 - _idris_t905);
  float _idris_t907 = (360.0 * _idris_t906);
  float _idris_t908 = (_idris_t903 / 2.302585092994046);
  float _idris_t909 = floor(_idris_t908);
  float _idris_t910 = (_idris_t908 - _idris_t909);
  float _idris_t911 = (4.0 * _idris_t910);
  float _idris_t912 = (66.0 + _idris_t911);
  float _idris_t913 = (_idris_t907 / 100.0);
  float _idris_t914 = floor(_idris_t913);
  float _idris_t915 = (_idris_t913 - _idris_t914);
  float _idris_t916 = (3.0 * _idris_t915);
  float _idris_t917 = (_idris_t912 + _idris_t916);
  float _idris_t918 = (_idris_t907 * 3.141592653589793);
  float _idris_t919 = (_idris_t918 / 180.0);
  float _idris_t920 = cos(_idris_t919);
  float _idris_t921 = (45.0 * _idris_t920);
  float _idris_t922 = sin(_idris_t919);
  float _idris_t923 = (45.0 * _idris_t922);
  bool _idris_t924 = (_idris_t917 > 8.0);
  float _idris_t926;
  if (_idris_t924) {
    float _idris_t928 = (_idris_t917 + 16.0);
    float _idris_t929 = (_idris_t928 / 116.0);
    float _idris_t930 = pow(_idris_t929, 3.0);
    _idris_t926 = _idris_t930;
  } else {
    float _idris_t927 = (_idris_t917 / 903.2962962962963);
    _idris_t926 = _idris_t927;
  }
  float _idris_t931 = (13.0 * _idris_t917);
  float _idris_t932 = (_idris_t921 / _idris_t931);
  float _idris_t933 = (_idris_t932 + 0.19783982482140777);
  float _idris_t935 = (_idris_t923 / _idris_t931);
  float _idris_t936 = (_idris_t935 + 0.46833630293240974);
  float _idris_t937 = (9.0 * _idris_t926);
  float _idris_t938 = (_idris_t937 * _idris_t933);
  float _idris_t939 = (4.0 * _idris_t936);
  float _idris_t940 = (_idris_t938 / _idris_t939);
  float _idris_t941 = (3.0 * _idris_t933);
  float _idris_t942 = (12.0 - _idris_t941);
  float _idris_t943 = (20.0 * _idris_t936);
  float _idris_t944 = (_idris_t942 - _idris_t943);
  float _idris_t945 = (_idris_t926 * _idris_t944);
  float _idris_t947 = (_idris_t945 / _idris_t939);
  float _idris_t948 = (3.2404542 * _idris_t940);
  float _idris_t949 = (1.5371385 * _idris_t926);
  float _idris_t950 = (_idris_t948 - _idris_t949);
  float _idris_t951 = (0.4985314 * _idris_t947);
  float _idris_t952 = (_idris_t950 - _idris_t951);
  float _idris_t953 = (-0.969266);
  float _idris_t954 = (_idris_t953 * _idris_t940);
  float _idris_t955 = (1.8760108 * _idris_t926);
  float _idris_t956 = (_idris_t954 + _idris_t955);
  float _idris_t957 = (0.041556 * _idris_t947);
  float _idris_t958 = (_idris_t956 + _idris_t957);
  float _idris_t959 = (0.0556434 * _idris_t940);
  float _idris_t960 = (0.2040259 * _idris_t926);
  float _idris_t961 = (_idris_t959 - _idris_t960);
  float _idris_t962 = (1.0572252 * _idris_t947);
  float _idris_t963 = (_idris_t961 + _idris_t962);
  float _idris_t964 = max(_idris_t952, 0.0);
  bool _idris_t965 = (_idris_t964 <= 0.0031308);
  float _idris_t967;
  if (_idris_t965) {
    float _idris_t972 = (12.92 * _idris_t964);
    _idris_t967 = _idris_t972;
  } else {
    float _idris_t968 = (1.0 / 2.4);
    float _idris_t969 = pow(_idris_t964, _idris_t968);
    float _idris_t970 = (1.055 * _idris_t969);
    float _idris_t971 = (_idris_t970 - 0.055);
    _idris_t967 = _idris_t971;
  }
  float _idris_t973 = clamp(_idris_t967, 0.0, 1.0);
  float _idris_t974 = max(_idris_t958, 0.0);
  bool _idris_t975 = (_idris_t974 <= 0.0031308);
  float _idris_t977;
  if (_idris_t975) {
    float _idris_t982 = (12.92 * _idris_t974);
    _idris_t977 = _idris_t982;
  } else {
    float _idris_t978 = (1.0 / 2.4);
    float _idris_t979 = pow(_idris_t974, _idris_t978);
    float _idris_t980 = (1.055 * _idris_t979);
    float _idris_t981 = (_idris_t980 - 0.055);
    _idris_t977 = _idris_t981;
  }
  float _idris_t983 = clamp(_idris_t977, 0.0, 1.0);
  float _idris_t984 = max(_idris_t963, 0.0);
  bool _idris_t985 = (_idris_t984 <= 0.0031308);
  float _idris_t987;
  if (_idris_t985) {
    float _idris_t992 = (12.92 * _idris_t984);
    _idris_t987 = _idris_t992;
  } else {
    float _idris_t988 = (1.0 / 2.4);
    float _idris_t989 = pow(_idris_t984, _idris_t988);
    float _idris_t990 = (1.055 * _idris_t989);
    float _idris_t991 = (_idris_t990 - 0.055);
    _idris_t987 = _idris_t991;
  }
  float _idris_t993 = clamp(_idris_t987, 0.0, 1.0);
  vec3 _idris_t994 = vec3(_idris_t973, _idris_t983, _idris_t993);
  float _idris_t995 = _idris_t768.z;
  bool _idris_t996 = (_idris_t995 > 0.0);
  vec3 _idris_t998;
  if (_idris_t996) {
    _idris_t998 = _idris_t35;
  } else {
    bool _idris_t1000 = (_idris_t995 < 0.0);
    vec3 _idris_t1002;
    if (_idris_t1000) {
      vec3 _idris_t1003 = vec3(1.0, 1.0, 1.0);
      _idris_t1002 = _idris_t1003;
    } else {
      _idris_t1002 = _idris_t994;
    }
    _idris_t998 = _idris_t1002;
  }
  vec4 _idris_t1005;
  if (_idris_t29) {
    float _idris_t1497 = (_idris_t897 + _idris_t885);
    float _idris_t1500 = (_idris_t899 + _idris_t891);
    float _idris_t1501 = abs(_idris_t1497);
    bool _idris_t1502 = (_idris_t1501 <= 3.4028234663852886e38);
    float _idris_t1504 = (_idris_t1502 ? 1.0 : 0.0);
    float _idris_t1505 = abs(_idris_t1500);
    bool _idris_t1506 = (_idris_t1505 <= 3.4028234663852886e38);
    float _idris_t1508 = (_idris_t1506 ? 1.0 : 0.0);
    float _idris_t1509 = (_idris_t1504 * _idris_t1508);
    float _idris_t1511 = abs(_idris_t891);
    bool _idris_t1512 = (_idris_t1511 <= 3.4028234663852886e38);
    float _idris_t1514 = (_idris_t1512 ? 1.0 : 0.0);
    float _idris_t1515 = (_idris_t1509 * _idris_t1514);
    float _idris_t1517 = abs(_idris_t885);
    bool _idris_t1518 = (_idris_t1517 <= 3.4028234663852886e38);
    float _idris_t1520 = (_idris_t1518 ? 1.0 : 0.0);
    float _idris_t1521 = (_idris_t1515 * _idris_t1520);
    float _idris_t1524 = abs(_idris_t897);
    bool _idris_t1525 = (_idris_t1524 > 0.0);
    float _idris_t1527;
    if (_idris_t1525) {
      float _idris_t1530 = (_idris_t1517 * 2.9802322387695313e-8);
      bool _idris_t1531 = (_idris_t1524 < _idris_t1530);
      float _idris_t1533;
      if (_idris_t1531) {
        _idris_t1533 = 0.0;
      } else {
        bool _idris_t1534 = (_idris_t1497 == _idris_t885);
        float _idris_t1536 = (_idris_t1534 ? 0.0 : 1.0);
        _idris_t1533 = _idris_t1536;
      }
      _idris_t1527 = _idris_t1533;
    } else {
      _idris_t1527 = 1.0;
    }
    float _idris_t1537 = (_idris_t1521 * _idris_t1527);
    float _idris_t1540 = abs(_idris_t899);
    bool _idris_t1541 = (_idris_t1540 > 0.0);
    float _idris_t1543;
    if (_idris_t1541) {
      float _idris_t1546 = (_idris_t1511 * 2.9802322387695313e-8);
      bool _idris_t1547 = (_idris_t1540 < _idris_t1546);
      float _idris_t1549;
      if (_idris_t1547) {
        _idris_t1549 = 0.0;
      } else {
        bool _idris_t1550 = (_idris_t1500 == _idris_t891);
        float _idris_t1552 = (_idris_t1550 ? 0.0 : 1.0);
        _idris_t1549 = _idris_t1552;
      }
      _idris_t1543 = _idris_t1549;
    } else {
      _idris_t1543 = 1.0;
    }
    float _idris_t1553 = (_idris_t1537 * _idris_t1543);
    vec4 _idris_t1555 = vec4(_idris_t1497, _idris_t1500, _idris_t995, _idris_t1553);
    float _idris_t1556 = _idris_t1555.x;
    float _idris_t1557 = _idris_t1555.y;
    float _idris_t1558 = _idris_t1555.z;
    float _idris_t1559 = _idris_t187.w;
    float _idris_t1560 = _idris_t1555.w;
    float _idris_t1561 = (_idris_t1559 * _idris_t1560);
    vec4 _idris_t1562 = vec4(_idris_t1556, _idris_t1557, _idris_t1558, _idris_t1561);
    _idris_t1005 = _idris_t1562;
  } else {
    vec4 _idris_t1006;
    if (_idris_t31) {
      float _idris_t1476 = abs(_idris_t902);
      bool _idris_t1477 = (_idris_t1476 <= 3.4028234663852886e38);
      float _idris_t1479 = (_idris_t1477 ? 1.0 : 0.0);
      float _idris_t1481 = abs(_idris_t903);
      bool _idris_t1482 = (_idris_t1481 <= 3.4028234663852886e38);
      float _idris_t1484 = (_idris_t1482 ? 1.0 : 0.0);
      float _idris_t1485 = (_idris_t1479 * _idris_t1484);
      float _idris_t1487 = abs(_idris_t995);
      bool _idris_t1488 = (_idris_t1487 <= 3.4028234663852886e38);
      float _idris_t1490 = (_idris_t1488 ? 1.0 : 0.0);
      float _idris_t1491 = (_idris_t1485 * _idris_t1490);
      float _idris_t1492 = _idris_t187.w;
      float _idris_t1493 = (_idris_t1491 * _idris_t1492);
      vec4 _idris_t1494 = vec4(_idris_t902, _idris_t903, _idris_t995, _idris_t1493);
      _idris_t1006 = _idris_t1494;
    } else {
      bool _idris_t1007 = (_idris_t23 > 0.0);
      vec4 _idris_t1009;
      if (_idris_t1007) {
        float _idris_t1468 = _idris_t998.x;
        float _idris_t1469 = _idris_t998.y;
        float _idris_t1470 = _idris_t998.z;
        vec4 _idris_t1471 = vec4(_idris_t1468, _idris_t1469, _idris_t1470, 1.0);
        _idris_t1009 = _idris_t1471;
      } else {
        float _idris_t1010 = float(u_zero_count);
        vec3 _idris_t1011 = _idris_t998;
        for (int _idris_t1011_index = 0; _idris_t1011_index < 32 && float(_idris_t1011_index) < _idris_t1010; ++_idris_t1011_index) {
          vec2 _idris_t1013 = u_zero_positions[int(float(_idris_t1011_index))];
          vec2 _idris_t1014 = (_idris_t18 * _idris_t1013);
          vec2 _idris_t1015 = (_idris_t20 + _idris_t1014);
          float _idris_t1016 = (9.0 - 1.25);
          float _idris_t1017 = (9.0 + 1.25);
          vec2 _idris_t1018 = (_idris_t13 - _idris_t1015);
          float _idris_t1019 = length(_idris_t1018);
          float _idris_t1020 = smoothstep(_idris_t1016, _idris_t1017, _idris_t1019);
          float _idris_t1021 = (1.0 - _idris_t1020);
          float _idris_t1022 = (5.0 - 1.25);
          float _idris_t1023 = (5.0 + 1.25);
          float _idris_t1026 = smoothstep(_idris_t1022, _idris_t1023, _idris_t1019);
          float _idris_t1027 = (1.0 - _idris_t1026);
          float _idris_t1028 = (_idris_t1021 - _idris_t1027);
          float _idris_t1029 = max(0.0, _idris_t1028);
          vec3 _idris_t1030 = vec3(0.04, 0.04, 0.04);
          float _idris_t1031 = (1.0 - _idris_t1029);
          vec3 _idris_t1032 = (_idris_t1031 * _idris_t1011);
          vec3 _idris_t1033 = (_idris_t1029 * _idris_t1030);
          vec3 _idris_t1034 = (_idris_t1032 + _idris_t1033);
          float _idris_t1035 = (6.8 - 1.25);
          float _idris_t1036 = (6.8 + 1.25);
          float _idris_t1039 = smoothstep(_idris_t1035, _idris_t1036, _idris_t1019);
          float _idris_t1040 = (1.0 - _idris_t1039);
          float _idris_t1041 = (5.5 - 1.25);
          float _idris_t1042 = (5.5 + 1.25);
          float _idris_t1045 = smoothstep(_idris_t1041, _idris_t1042, _idris_t1019);
          float _idris_t1046 = (1.0 - _idris_t1045);
          float _idris_t1047 = (_idris_t1040 - _idris_t1046);
          float _idris_t1048 = max(0.0, _idris_t1047);
          vec3 _idris_t1049 = vec3(0.98, 0.98, 0.98);
          float _idris_t1050 = (1.0 - _idris_t1048);
          vec3 _idris_t1051 = (_idris_t1050 * _idris_t1034);
          vec3 _idris_t1052 = (_idris_t1048 * _idris_t1049);
          vec3 _idris_t1053 = (_idris_t1051 + _idris_t1052);
          float _idris_t1054 = (float(_idris_t1011_index) + 1.0);
          _idris_t1011 = _idris_t1053;
        }
        float _idris_t1055 = float(u_pole_count);
        vec3 _idris_t1056 = _idris_t1011;
        for (int _idris_t1056_index = 0; _idris_t1056_index < 32 && float(_idris_t1056_index) < _idris_t1055; ++_idris_t1056_index) {
          vec2 _idris_t1058 = u_pole_positions[int(float(_idris_t1056_index))];
          vec2 _idris_t1059 = (_idris_t18 * _idris_t1058);
          vec2 _idris_t1060 = (_idris_t20 + _idris_t1059);
          float _idris_t1061 = (-7.0);
          vec2 _idris_t1063 = vec2(_idris_t1061, _idris_t1061);
          vec2 _idris_t1064 = (_idris_t1060 + _idris_t1063);
          vec2 _idris_t1065 = vec2(7.0, 7.0);
          vec2 _idris_t1066 = (_idris_t1060 + _idris_t1065);
          vec2 _idris_t1067 = (_idris_t1066 - _idris_t1064);
          float _idris_t1068 = dot(_idris_t1067, _idris_t1067);
          float _idris_t1069 = max(_idris_t1068, 1e-6);
          vec2 _idris_t1070 = (_idris_t13 - _idris_t1064);
          float _idris_t1071 = dot(_idris_t1070, _idris_t1067);
          float _idris_t1072 = (_idris_t1071 / _idris_t1069);
          float _idris_t1073 = clamp(_idris_t1072, 0.0, 1.0);
          vec2 _idris_t1074 = (_idris_t1073 * _idris_t1067);
          vec2 _idris_t1075 = (_idris_t1064 + _idris_t1074);
          vec2 _idris_t1076 = (_idris_t13 - _idris_t1075);
          float _idris_t1077 = length(_idris_t1076);
          float _idris_t1078 = (2.4 - 1.0);
          float _idris_t1079 = (2.4 + 1.0);
          float _idris_t1080 = smoothstep(_idris_t1078, _idris_t1079, _idris_t1077);
          float _idris_t1081 = (1.0 - _idris_t1080);
          vec2 _idris_t1083 = vec2(_idris_t1061, 7.0);
          vec2 _idris_t1084 = (_idris_t1060 + _idris_t1083);
          vec2 _idris_t1086 = vec2(7.0, _idris_t1061);
          vec2 _idris_t1087 = (_idris_t1060 + _idris_t1086);
          vec2 _idris_t1088 = (_idris_t1087 - _idris_t1084);
          float _idris_t1089 = dot(_idris_t1088, _idris_t1088);
          float _idris_t1090 = max(_idris_t1089, 1e-6);
          vec2 _idris_t1091 = (_idris_t13 - _idris_t1084);
          float _idris_t1092 = dot(_idris_t1091, _idris_t1088);
          float _idris_t1093 = (_idris_t1092 / _idris_t1090);
          float _idris_t1094 = clamp(_idris_t1093, 0.0, 1.0);
          vec2 _idris_t1095 = (_idris_t1094 * _idris_t1088);
          vec2 _idris_t1096 = (_idris_t1084 + _idris_t1095);
          vec2 _idris_t1097 = (_idris_t13 - _idris_t1096);
          float _idris_t1098 = length(_idris_t1097);
          float _idris_t1101 = smoothstep(_idris_t1078, _idris_t1079, _idris_t1098);
          float _idris_t1102 = (1.0 - _idris_t1101);
          vec3 _idris_t1103 = vec3(0.04, 0.04, 0.04);
          float _idris_t1104 = max(_idris_t1081, _idris_t1102);
          float _idris_t1105 = (1.0 - _idris_t1104);
          vec3 _idris_t1106 = (_idris_t1105 * _idris_t1056);
          vec3 _idris_t1107 = (_idris_t1104 * _idris_t1103);
          vec3 _idris_t1108 = (_idris_t1106 + _idris_t1107);
          float _idris_t1109 = (float(_idris_t1056_index) + 1.0);
          _idris_t1056 = _idris_t1108;
        }
        vec3 _idris_t1110 = _idris_t1056;
        for (int _idris_t1110_index = 0; _idris_t1110_index < 24 && float(_idris_t1110_index) < 24.0; ++_idris_t1110_index) {
          vec2 _idris_t1112 = u_remote_pole_positions[int(float(_idris_t1110_index))];
          vec2 _idris_t1113 = (_idris_t18 * _idris_t1112);
          vec2 _idris_t1114 = (_idris_t20 + _idris_t1113);
          float _idris_t1115 = (-7.0);
          vec2 _idris_t1117 = vec2(_idris_t1115, _idris_t1115);
          vec2 _idris_t1118 = (_idris_t1114 + _idris_t1117);
          vec2 _idris_t1119 = vec2(7.0, 7.0);
          vec2 _idris_t1120 = (_idris_t1114 + _idris_t1119);
          vec2 _idris_t1121 = (_idris_t1120 - _idris_t1118);
          float _idris_t1122 = dot(_idris_t1121, _idris_t1121);
          float _idris_t1123 = max(_idris_t1122, 1e-6);
          vec2 _idris_t1124 = (_idris_t13 - _idris_t1118);
          float _idris_t1125 = dot(_idris_t1124, _idris_t1121);
          float _idris_t1126 = (_idris_t1125 / _idris_t1123);
          float _idris_t1127 = clamp(_idris_t1126, 0.0, 1.0);
          vec2 _idris_t1128 = (_idris_t1127 * _idris_t1121);
          vec2 _idris_t1129 = (_idris_t1118 + _idris_t1128);
          vec2 _idris_t1130 = (_idris_t13 - _idris_t1129);
          float _idris_t1131 = length(_idris_t1130);
          float _idris_t1132 = (2.4 - 1.0);
          float _idris_t1133 = (2.4 + 1.0);
          float _idris_t1134 = smoothstep(_idris_t1132, _idris_t1133, _idris_t1131);
          float _idris_t1135 = (1.0 - _idris_t1134);
          vec2 _idris_t1137 = vec2(_idris_t1115, 7.0);
          vec2 _idris_t1138 = (_idris_t1114 + _idris_t1137);
          vec2 _idris_t1140 = vec2(7.0, _idris_t1115);
          vec2 _idris_t1141 = (_idris_t1114 + _idris_t1140);
          vec2 _idris_t1142 = (_idris_t1141 - _idris_t1138);
          float _idris_t1143 = dot(_idris_t1142, _idris_t1142);
          float _idris_t1144 = max(_idris_t1143, 1e-6);
          vec2 _idris_t1145 = (_idris_t13 - _idris_t1138);
          float _idris_t1146 = dot(_idris_t1145, _idris_t1142);
          float _idris_t1147 = (_idris_t1146 / _idris_t1144);
          float _idris_t1148 = clamp(_idris_t1147, 0.0, 1.0);
          vec2 _idris_t1149 = (_idris_t1148 * _idris_t1142);
          vec2 _idris_t1150 = (_idris_t1138 + _idris_t1149);
          vec2 _idris_t1151 = (_idris_t13 - _idris_t1150);
          float _idris_t1152 = length(_idris_t1151);
          float _idris_t1155 = smoothstep(_idris_t1132, _idris_t1133, _idris_t1152);
          float _idris_t1156 = (1.0 - _idris_t1155);
          vec3 _idris_t1157 = vec3(0.04, 0.04, 0.04);
          float _idris_t1158 = max(_idris_t1135, _idris_t1156);
          float _idris_t1159 = (1.0 - _idris_t1158);
          vec3 _idris_t1160 = (_idris_t1159 * _idris_t1110);
          vec3 _idris_t1161 = (_idris_t1158 * _idris_t1157);
          vec3 _idris_t1162 = (_idris_t1160 + _idris_t1161);
          float _idris_t1163 = (float(_idris_t1110_index) + 1.0);
          _idris_t1110 = _idris_t1162;
        }
        float _idris_t1167 = (0.048 * _idris_t16);
        float _idris_t1168 = clamp(_idris_t1167, 26.0, 38.0);
        float _idris_t1169 = (_idris_t1168 + 16.0);
        vec2 _idris_t1171 = vec2(_idris_t1169, _idris_t1169);
        float _idris_t1172 = _idris_t1171.x;
        float _idris_t1173 = (2.0 * _idris_t1168);
        float _idris_t1174 = (_idris_t1172 + _idris_t1173);
        float _idris_t1175 = (_idris_t1174 + 14.0);
        float _idris_t1176 = _idris_t1171.y;
        vec2 _idris_t1177 = vec2(_idris_t1175, _idris_t1176);
        float _idris_t1178 = float(u_placement_kind);
        bool _idris_t1179 = (_idris_t1178 == 0.0);
        bool _idris_t1182 = (_idris_t1178 == 1.0);
        float _idris_t1184 = (_idris_t1168 - 1.25);
        float _idris_t1185 = (_idris_t1168 + 1.25);
        vec2 _idris_t1186 = (_idris_t13 - _idris_t1171);
        float _idris_t1187 = length(_idris_t1186);
        float _idris_t1188 = smoothstep(_idris_t1184, _idris_t1185, _idris_t1187);
        float _idris_t1189 = (1.0 - _idris_t1188);
        vec3 _idris_t1190;
        if (_idris_t1179) {
          vec3 _idris_t1192 = vec3(0.94, 0.94, 0.94);
          _idris_t1190 = _idris_t1192;
        } else {
          vec3 _idris_t1191 = vec3(0.04, 0.04, 0.04);
          _idris_t1190 = _idris_t1191;
        }
        vec3 _idris_t1193;
        if (_idris_t1179) {
          vec3 _idris_t1195 = vec3(0.05, 0.05, 0.05);
          _idris_t1193 = _idris_t1195;
        } else {
          vec3 _idris_t1194 = vec3(0.96, 0.96, 0.96);
          _idris_t1193 = _idris_t1194;
        }
        float _idris_t1196 = (_idris_t1189 * 0.86);
        float _idris_t1197 = (1.0 - _idris_t1196);
        vec3 _idris_t1198 = (_idris_t1197 * _idris_t1110);
        vec3 _idris_t1199 = (_idris_t1196 * _idris_t1190);
        vec3 _idris_t1200 = (_idris_t1198 + _idris_t1199);
        float _idris_t1201 = (_idris_t1168 * 0.4);
        float _idris_t1202 = (_idris_t1168 * 0.25);
        float _idris_t1203 = (_idris_t1201 - 1.25);
        float _idris_t1204 = (_idris_t1201 + 1.25);
        float _idris_t1207 = smoothstep(_idris_t1203, _idris_t1204, _idris_t1187);
        float _idris_t1208 = (1.0 - _idris_t1207);
        float _idris_t1209 = (_idris_t1202 - 1.25);
        float _idris_t1210 = (_idris_t1202 + 1.25);
        float _idris_t1213 = smoothstep(_idris_t1209, _idris_t1210, _idris_t1187);
        float _idris_t1214 = (1.0 - _idris_t1213);
        float _idris_t1215 = (_idris_t1208 - _idris_t1214);
        float _idris_t1216 = max(0.0, _idris_t1215);
        float _idris_t1217 = (1.0 - _idris_t1216);
        vec3 _idris_t1218 = (_idris_t1217 * _idris_t1200);
        vec3 _idris_t1219 = (_idris_t1216 * _idris_t1193);
        vec3 _idris_t1220 = (_idris_t1218 + _idris_t1219);
        vec2 _idris_t1223 = (_idris_t13 - _idris_t1177);
        float _idris_t1224 = length(_idris_t1223);
        float _idris_t1225 = smoothstep(_idris_t1184, _idris_t1185, _idris_t1224);
        float _idris_t1226 = (1.0 - _idris_t1225);
        vec3 _idris_t1227;
        if (_idris_t1182) {
          vec3 _idris_t1229 = vec3(0.94, 0.94, 0.94);
          _idris_t1227 = _idris_t1229;
        } else {
          vec3 _idris_t1228 = vec3(0.04, 0.04, 0.04);
          _idris_t1227 = _idris_t1228;
        }
        vec3 _idris_t1230;
        if (_idris_t1182) {
          vec3 _idris_t1232 = vec3(0.05, 0.05, 0.05);
          _idris_t1230 = _idris_t1232;
        } else {
          vec3 _idris_t1231 = vec3(0.96, 0.96, 0.96);
          _idris_t1230 = _idris_t1231;
        }
        float _idris_t1233 = (_idris_t1226 * 0.86);
        float _idris_t1234 = (1.0 - _idris_t1233);
        vec3 _idris_t1235 = (_idris_t1234 * _idris_t1220);
        vec3 _idris_t1236 = (_idris_t1233 * _idris_t1227);
        vec3 _idris_t1237 = (_idris_t1235 + _idris_t1236);
        float _idris_t1238 = (-9.0);
        vec2 _idris_t1240 = vec2(_idris_t1238, _idris_t1238);
        vec2 _idris_t1241 = (_idris_t1177 + _idris_t1240);
        vec2 _idris_t1242 = vec2(9.0, 9.0);
        vec2 _idris_t1243 = (_idris_t1177 + _idris_t1242);
        vec2 _idris_t1244 = (_idris_t1243 - _idris_t1241);
        float _idris_t1245 = dot(_idris_t1244, _idris_t1244);
        float _idris_t1246 = max(_idris_t1245, 1e-6);
        vec2 _idris_t1247 = (_idris_t13 - _idris_t1241);
        float _idris_t1248 = dot(_idris_t1247, _idris_t1244);
        float _idris_t1249 = (_idris_t1248 / _idris_t1246);
        float _idris_t1250 = clamp(_idris_t1249, 0.0, 1.0);
        vec2 _idris_t1251 = (_idris_t1250 * _idris_t1244);
        vec2 _idris_t1252 = (_idris_t1241 + _idris_t1251);
        vec2 _idris_t1253 = (_idris_t13 - _idris_t1252);
        float _idris_t1254 = length(_idris_t1253);
        float _idris_t1255 = (2.2 - 1.0);
        float _idris_t1256 = (2.2 + 1.0);
        float _idris_t1257 = smoothstep(_idris_t1255, _idris_t1256, _idris_t1254);
        float _idris_t1258 = (1.0 - _idris_t1257);
        vec2 _idris_t1260 = vec2(_idris_t1238, 9.0);
        vec2 _idris_t1261 = (_idris_t1177 + _idris_t1260);
        vec2 _idris_t1263 = vec2(9.0, _idris_t1238);
        vec2 _idris_t1264 = (_idris_t1177 + _idris_t1263);
        vec2 _idris_t1265 = (_idris_t1264 - _idris_t1261);
        float _idris_t1266 = dot(_idris_t1265, _idris_t1265);
        float _idris_t1267 = max(_idris_t1266, 1e-6);
        vec2 _idris_t1268 = (_idris_t13 - _idris_t1261);
        float _idris_t1269 = dot(_idris_t1268, _idris_t1265);
        float _idris_t1270 = (_idris_t1269 / _idris_t1267);
        float _idris_t1271 = clamp(_idris_t1270, 0.0, 1.0);
        vec2 _idris_t1272 = (_idris_t1271 * _idris_t1265);
        vec2 _idris_t1273 = (_idris_t1261 + _idris_t1272);
        vec2 _idris_t1274 = (_idris_t13 - _idris_t1273);
        float _idris_t1275 = length(_idris_t1274);
        float _idris_t1278 = smoothstep(_idris_t1255, _idris_t1256, _idris_t1275);
        float _idris_t1279 = (1.0 - _idris_t1278);
        float _idris_t1280 = max(_idris_t1258, _idris_t1279);
        float _idris_t1281 = (1.0 - _idris_t1280);
        vec3 _idris_t1282 = (_idris_t1281 * _idris_t1237);
        vec3 _idris_t1283 = (_idris_t1280 * _idris_t1230);
        vec3 _idris_t1284 = (_idris_t1282 + _idris_t1283);
        bool _idris_t1285 = (_idris_t182 > 0.0);
        vec3 _idris_t1287;
        if (_idris_t1285) {
          float _idris_t1288 = (33.0 - 1.0);
          float _idris_t1289 = float(u_paused);
          float _idris_t1297 = (_idris_t1173 + 14.0);
          float _idris_t1299 = (_idris_t4 - _idris_t1169);
          float _idris_t1300 = _idris_t13.x;
          float _idris_t1301 = (_idris_t1299 - _idris_t1300);
          float _idris_t1302 = (_idris_t1301 / _idris_t1297);
          float _idris_t1303 = (_idris_t1302 + 0.5);
          float _idris_t1304 = floor(_idris_t1303);
          float _idris_t1305 = clamp(_idris_t1304, 0.0, 2.0);
          float _idris_t1306 = (_idris_t1297 * _idris_t1305);
          float _idris_t1307 = (_idris_t1306 - _idris_t1301);
          float _idris_t1308 = (_idris_t1307 / _idris_t1168);
          float _idris_t1310 = (10.0 * _idris_t1168);
          float _idris_t1311 = (_idris_t1310 + 88.0);
          bool _idris_t1312 = (_idris_t4 < _idris_t1311);
          float _idris_t1314;
          if (_idris_t1312) {
            float _idris_t1315 = (_idris_t1169 + _idris_t1297);
            _idris_t1314 = _idris_t1315;
          } else {
            _idris_t1314 = _idris_t1169;
          }
          float _idris_t1316 = _idris_t13.y;
          float _idris_t1317 = (_idris_t1316 - _idris_t1314);
          float _idris_t1318 = (_idris_t1317 / _idris_t1168);
          float _idris_t1319 = (3.0 - _idris_t1305);
          bool _idris_t1320 = (_idris_t1319 == _idris_t182);
          float _idris_t1322 = (_idris_t1168 - 1.0);
          float _idris_t1323 = (_idris_t1168 + 1.0);
          float _idris_t1324 = (_idris_t1308 * _idris_t1308);
          float _idris_t1325 = (_idris_t1318 * _idris_t1318);
          float _idris_t1326 = (_idris_t1324 + _idris_t1325);
          float _idris_t1327 = sqrt(_idris_t1326);
          float _idris_t1328 = (_idris_t1168 * _idris_t1327);
          float _idris_t1329 = smoothstep(_idris_t1322, _idris_t1323, _idris_t1328);
          float _idris_t1330 = (1.0 - _idris_t1329);
          vec3 _idris_t1331;
          if (_idris_t1320) {
            vec3 _idris_t1333 = vec3(0.04, 0.08, 0.09);
            _idris_t1331 = _idris_t1333;
          } else {
            vec3 _idris_t1332 = vec3(0.96, 0.97, 0.98);
            _idris_t1331 = _idris_t1332;
          }
          vec3 _idris_t1334;
          if (_idris_t1320) {
            vec3 _idris_t1336 = vec3(0.78, 0.98, 0.91);
            _idris_t1334 = _idris_t1336;
          } else {
            vec3 _idris_t1335 = vec3(0.045, 0.055, 0.075);
            _idris_t1334 = _idris_t1335;
          }
          float _idris_t1337 = (_idris_t1330 * 0.92);
          float _idris_t1338 = (1.0 - _idris_t1337);
          vec3 _idris_t1339 = (_idris_t1338 * _idris_t1284);
          vec3 _idris_t1340 = (_idris_t1337 * _idris_t1334);
          vec3 _idris_t1341 = (_idris_t1339 + _idris_t1340);
          float _idris_t1342 = abs(_idris_t1308);
          float _idris_t1343;
          if (_idris_t1320) {
            float _idris_t1344 = (_idris_t1318 - 0.29);
            _idris_t1343 = _idris_t1344;
          } else {
            _idris_t1343 = _idris_t1318;
          }
          float _idris_t1345 = (_idris_t1342 - 0.43);
          float _idris_t1346 = abs(_idris_t1343);
          float _idris_t1347 = (_idris_t1346 - 0.055);
          float _idris_t1348 = max(_idris_t1345, _idris_t1347);
          float _idris_t1349 = (_idris_t1342 * _idris_t1342);
          float _idris_t1351 = (_idris_t1346 - 0.232);
          float _idris_t1354 = (_idris_t1351 * _idris_t1351);
          float _idris_t1355 = (_idris_t1349 + _idris_t1354);
          float _idris_t1356 = sqrt(_idris_t1355);
          float _idris_t1357 = (_idris_t1356 - 0.085);
          float _idris_t1358 = (_idris_t1342 - 0.51);
          float _idris_t1359 = (6.28318530718 * _idris_t1308);
          float _idris_t1360 = sin(_idris_t1359);
          float _idris_t1361 = (0.18 * _idris_t1360);
          float _idris_t1362 = (_idris_t1343 - _idris_t1361);
          float _idris_t1363 = abs(_idris_t1362);
          float _idris_t1364 = (_idris_t1363 - 0.075);
          float _idris_t1365 = max(_idris_t1358, _idris_t1364);
          float _idris_t1366 = (_idris_t1342 - 0.177);
          float _idris_t1367 = abs(_idris_t1366);
          float _idris_t1368 = (_idris_t1367 - 0.075);
          float _idris_t1369 = abs(_idris_t1318);
          float _idris_t1370 = (_idris_t1369 - 0.37);
          float _idris_t1371 = max(_idris_t1368, _idris_t1370);
          float _idris_t1372 = (-0.23);
          float _idris_t1373 = (_idris_t1372 - _idris_t1308);
          float _idris_t1375 = (1.6 * _idris_t1369);
          float _idris_t1376 = (_idris_t1308 + _idris_t1375);
          float _idris_t1377 = (_idris_t1376 - 0.44);
          float _idris_t1378 = max(_idris_t1373, _idris_t1377);
          bool _idris_t1379 = (_idris_t1305 == 2.0);
          float _idris_t1381;
          if (_idris_t1379) {
            _idris_t1381 = _idris_t1365;
          } else {
            bool _idris_t1382 = (_idris_t1305 == 1.0);
            float _idris_t1384;
            if (_idris_t1382) {
              float _idris_t1388 = min(_idris_t1348, _idris_t1357);
              _idris_t1384 = _idris_t1388;
            } else {
              bool _idris_t1385 = (_idris_t1289 > 0.0);
              float _idris_t1387 = (_idris_t1385 ? _idris_t1378 : _idris_t1371);
              _idris_t1384 = _idris_t1387;
            }
            _idris_t1381 = _idris_t1384;
          }
          float _idris_t1389 = (-0.9);
          float _idris_t1390 = (_idris_t1381 * _idris_t1168);
          float _idris_t1391 = smoothstep(_idris_t1389, 0.9, _idris_t1390);
          float _idris_t1392 = (1.0 - _idris_t1391);
          float _idris_t1393 = (_idris_t1168 * 0.095);
          float _idris_t1394 = (_idris_t1393 + 0.5);
          float _idris_t1395 = floor(_idris_t1394);
          float _idris_t1396 = max(2.0, _idris_t1395);
          float _idris_t1397;
          if (_idris_t1320) {
            float _idris_t1398 = (_idris_t1308 * _idris_t1168);
            float _idris_t1399 = (_idris_t1398 / _idris_t1396);
            float _idris_t1400 = (_idris_t1318 + 0.34);
            float _idris_t1401 = (_idris_t1400 * _idris_t1168);
            float _idris_t1402 = (_idris_t1401 / _idris_t1396);
            float _idris_t1403 = (_idris_t1288 / 10.0);
            float _idris_t1404 = floor(_idris_t1403);
            bool _idris_t1405 = (_idris_t1404 > 0.0);
            float _idris_t1407 = (_idris_t1405 ? 3.5 : 5.5);
            float _idris_t1408 = (_idris_t1399 + _idris_t1407);
            float _idris_t1409 = floor(_idris_t1408);
            float _idris_t1410 = (2.5 - _idris_t1402);
            float _idris_t1411 = floor(_idris_t1410);
            bool _idris_t1412 = (_idris_t1409 < 3.5);
            float _idris_t1414;
            if (_idris_t1412) {
              _idris_t1414 = _idris_t1404;
            } else {
              float _idris_t1415 = (10.0 * _idris_t1404);
              float _idris_t1416 = (_idris_t1288 - _idris_t1415);
              _idris_t1414 = _idris_t1416;
            }
            float _idris_t1419;
            if (_idris_t1412) {
              _idris_t1419 = _idris_t1409;
            } else {
              float _idris_t1420 = (_idris_t1409 - 4.0);
              _idris_t1419 = _idris_t1420;
            }
            float _idris_t1421 = (3.0 * _idris_t1411);
            float _idris_t1422 = (14.0 - _idris_t1421);
            float _idris_t1423 = (_idris_t1422 - _idris_t1419);
            bool _idris_t1424 = (_idris_t1414 == 1.0);
            float _idris_t1426;
            if (_idris_t1424) {
              _idris_t1426 = 11415.0;
            } else {
              bool _idris_t1427 = (_idris_t1414 == 2.0);
              float _idris_t1429;
              if (_idris_t1427) {
                _idris_t1429 = 29671.0;
              } else {
                bool _idris_t1430 = (_idris_t1414 == 3.0);
                float _idris_t1432;
                if (_idris_t1430) {
                  _idris_t1432 = 29647.0;
                } else {
                  bool _idris_t1433 = (_idris_t1414 == 4.0);
                  float _idris_t1435;
                  if (_idris_t1433) {
                    _idris_t1435 = 23497.0;
                  } else {
                    bool _idris_t1436 = (_idris_t1414 == 6.0);
                    float _idris_t1438 = (_idris_t1436 ? 31215.0 : 0.0);
                    _idris_t1435 = _idris_t1438;
                  }
                  _idris_t1432 = _idris_t1435;
                }
                _idris_t1429 = _idris_t1432;
              }
              _idris_t1426 = _idris_t1429;
            }
            float _idris_t1439 = (_idris_t1426 + 0.5);
            float _idris_t1440 = clamp(_idris_t1423, 0.0, 14.0);
            float _idris_t1441 = pow(2.0, _idris_t1440);
            float _idris_t1442 = (_idris_t1439 / _idris_t1441);
            float _idris_t1443 = floor(_idris_t1442);
            float _idris_t1444 = (0.5 * _idris_t1443);
            float _idris_t1445 = floor(_idris_t1444);
            float _idris_t1446 = (2.0 * _idris_t1445);
            float _idris_t1447 = (_idris_t1443 - _idris_t1446);
            float _idris_t1448 = (_idris_t1419 - 1.0);
            float _idris_t1449 = abs(_idris_t1448);
            bool _idris_t1450 = (_idris_t1449 > 1.0);
            float _idris_t1452;
            if (_idris_t1450) {
              _idris_t1452 = 0.0;
            } else {
              float _idris_t1453 = (_idris_t1411 - 2.0);
              float _idris_t1454 = abs(_idris_t1453);
              bool _idris_t1455 = (_idris_t1454 > 2.0);
              float _idris_t1457 = (_idris_t1455 ? 0.0 : _idris_t1447);
              _idris_t1452 = _idris_t1457;
            }
            _idris_t1397 = _idris_t1452;
          } else {
            _idris_t1397 = 0.0;
          }
          float _idris_t1458 = max(_idris_t1392, _idris_t1397);
          float _idris_t1459 = (_idris_t1330 * _idris_t1458);
          float _idris_t1460 = (1.0 - _idris_t1459);
          vec3 _idris_t1461 = (_idris_t1460 * _idris_t1341);
          vec3 _idris_t1462 = (_idris_t1459 * _idris_t1331);
          vec3 _idris_t1463 = (_idris_t1461 + _idris_t1462);
          _idris_t1287 = _idris_t1463;
        } else {
          _idris_t1287 = _idris_t1284;
        }
        float _idris_t1464 = _idris_t1287.x;
        float _idris_t1465 = _idris_t1287.y;
        float _idris_t1466 = _idris_t1287.z;
        vec4 _idris_t1467 = vec4(_idris_t1464, _idris_t1465, _idris_t1466, 1.0);
        _idris_t1009 = _idris_t1467;
      }
      _idris_t1006 = _idris_t1009;
    }
    _idris_t1005 = _idris_t1006;
  }
  _idris_fragColor = _idris_t1005;
}

