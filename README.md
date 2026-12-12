# 同济大学模拟器

<div align="center">
  <img alt="Tests with node --test" src="https://img.shields.io/badge/tests-node%20--test-328565">
  <img alt="MIT license" src="https://img.shields.io/badge/license-MIT-blue">
  <img alt="Version 1.0.0" src="https://img.shields.io/badge/version-1.0.0-ffbb39">
  <img alt="JavaScript" src="https://img.shields.io/badge/language-JavaScript-385897">
</div>

[同济大学模拟器](https://tjsim.hachile.org/) 是一款像素风校园生活模拟游戏。一局从大一上学期开始，走过八个学期，直到毕业。选课、竞赛、恋爱和偶遇都会影响这段大学生活。

[简体中文](https://tjsim.hachile.org/) / [繁體中文](https://tjsim.hachile.org/fz/) / [English](https://tjsim.hachile.org/en/) / [日本語](https://tjsim.hachile.org/ja/) / [한국어](https://tjsim.hachile.org/ko/) / [Deutsch](https://tjsim.hachile.org/de/) / [Français](https://tjsim.hachile.org/fr/) / [Italiano](https://tjsim.hachile.org/it/)

在标题画面或游戏中点右上角的地球图标切换语言。同一浏览器内的八个语言版本共用进度与结局图鉴，手记会随语言切换，玩家填写的名字保持原样。

[![从四平路的校门开始游戏](assets/gate.webp)](https://tjsim.hachile.org/)

[四年怎样度过](#四年怎样度过) / [存档与纪念卡](#存档与纪念卡) / [本地运行](#本地运行) / [测试与贡献](#测试与贡献) / [许可与素材](#许可与素材)

## 四年怎样度过

你可以试着做一座能称重的纸桥，和队友准备数学建模竞赛，或是在赶完校报后陪朋友去吃饭。时间有限，每次选择都要在学业、科研、实践、人缘和压力之间权衡。

| 阶段 | 面对的选择 |
| --- | --- |
| 新生报到 | 选择头像、昵称和 6 个专业方向中的一个，领取校园卡。 |
| 选课与抢课 | 每学期有 15 个必修学分，再选 1 至 2 门课。热门课的白色指针进入绿色区域时，点击抢课或按空格键。也可抽签，落选后能补选。 |
| 校园生活 | 每学期安排 4 次行动，参加竞赛、积累科研经验，或与同学相处。好感达到 60 后可以表白。21 个随机事件中每学期会遇到一个，做选择不消耗行动。 |
| 期末 | 选择复习方式，查看成绩单。未通过的课程会扣 4 学分，下学期可安排补修。 |
| 大三下 | 申请留校保研需要累计绩点 3.50、108 学分、无待补修课程，并且科研达到 45 或获奖至少 2 次。也可考虑外校推免、考研、秋招、创业、志愿服务或自由探索。 |
| 毕业 | 修够 144 学分并通过全部课程。去向、恋情和四年的积累会决定你获得哪一种结局。学分不足也有专属故事。 |

本作是非官方校园游戏。人物、数值和推免条件为玩法设计。选课和升学请以学校正式通知为准。

## 存档与纪念卡

进度和结局图鉴自动保存在当前浏览器的 `localStorage` 中，键名为 `tjsim:game:v1`。无需登录。清除网站数据会丢失本机副本。

在标题页左上角打开 [UniGun 云存档](https://tjsim.hachile.org/#cloud)，授权后可手动备份角色昵称、游戏进度和结局图鉴。每个账号有一个云存档，登录时不会自动上传。换设备后选择「恢复到本机」会替换当前进度，并保留本机已解锁的结局。备份被另一台设备更新时请先刷新再操作。删除云端副本不影响本机，可在 [UniGun Portal](https://unigun.hachile.org/#account) 取消授权。

毕业时可以下载一张带有姓名、专业和成绩的 PNG 纪念卡。回到标题后，从图鉴可以回看刚结束的一局。领取新校园卡会覆盖上一局进度，已解锁的结局仍会保留。

## 本地运行

在仓库根目录用 Python 3 启动静态服务器，浏览器打开 [本地游戏](http://127.0.0.1:8000/)。

```sh
python -m http.server 8000 --bind 127.0.0.1
```

游戏不需要构建、安装前端依赖或配置数据库。正式站通过 GitHub Pages 发布 `main` 分支的根目录，域名由 [CNAME](CNAME) 指定。

## 测试与贡献

使用 Node.js 22 或更高版本运行内置测试。

```sh
node --test
```

[测试](tests/game.test.mjs) 覆盖抢课和补选、竞赛、恋爱、补修与推免条件，并从报到开始走完全部 12 种结局。测试指定随机数，便于复现不同路线。

简体中文使用根目录的 [index.html](index.html)。更新页面或 [翻译词典](locales/) 后，运行 `node tools/pages.mjs` 生成其余七个入口页。各版本共用游戏逻辑和图片。[语言测试](tests/languages.test.mjs) 检查入口页、译文占位符及跨语言存档。

欢迎提交校园事件和剧情。将课程、人物和事件写入 [campus.js](campus.js)，涉及结算规则时修改 [game.js](game.js) 并补充测试。页面渲染在 [views.js](views.js)，浏览器交互和存档在 [main.js](main.js)。提交前请检查电脑和手机布局，并说明如何触发新内容。

## 许可与素材

项目代码使用 [MIT 许可证](LICENSE)。校门、场景、标题和角色插图为本游戏使用 AI 生成的素材。配乐由 [sound.js](sound.js) 在浏览器中合成。像素字体使用 [方舟像素字体](https://github.com/TakWolf/ark-pixel-font)，遵循 [SIL Open Font License 1.1](assets/OFL.txt)。
