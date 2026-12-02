# 变流器混版运行资格

模拟版本仅用代号，站端试验仪、装置并联、负荷和更新来件均来自本地数据。

## 现场资料

- inputs/site.json 是设备能力、场地图和现场登记资料，字段按所在设备的单位读。
- inputs/telemetry.json 是设备观测来件。receivedAt 是网关收件时间，device 标识发送端，type 标识消息，payload 内的 at、readingAt、observedAt、sampleAt 或区间起止是设备观测时间。时间以场景起点起算的秒表示，各资料使用同一时间轴。原样保留补报与重送。

站端最大支路功率本地共享，组内其它装置仍在出力时须计入。响应实测的版本、参数、站点和参与组合共同决定适用范围，设备限温会缩小当前可证功率。装置的 activate、flash 和回退过程按版本下的 noInterrupt 解释；running 的实态参数和序列代次独立于 update 进度。

## 本地检查

使用 Node.js 22。读取工具会显示资料段、设备和来件数，可传入另一份包含两种 JSON 的目录。

```sh
npm ci --offline --ignore-scripts --no-audit --no-fund
node inspect-inputs.mjs
npm test
```

现有测试检查载荷读取、备用目录及坏记录提示。设备动作由本地合成数据和仿真定义。
