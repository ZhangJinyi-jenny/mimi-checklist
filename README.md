# 喵喵清单 · 桌面待办与宠物陪伴

把临时任务记在桌角，把昨天没做完的事找回来，周末再看看自己完成了什么。

**[在线体验 ↗](https://zhangjinyi-jenny.github.io/mimi-checklist/)**　·　[产品设计](#我做了哪些取舍)　·　[内测与验证](#怎么判断它有没有用)

<p align="center">
  <img src="assets/desktop.png" width="26%" alt="Mac 任务模块与专注时长">
  &nbsp;&nbsp;
  <img src="assets/sheltie.png" width="32%" alt="喜乐蒂与深色主题">
  &nbsp;&nbsp;
  <img src="assets/windows.png" width="30%" alt="Windows 内测界面">
</p>

## 下载桌面测试版

<!-- downloads -->
| 电脑系统 | 安装包 |
| --- | --- |
| macOS 14 及以上 · Apple 芯片 | [下载 Mac 版 2.6.2（DMG）](https://github.com/ZhangJinyi-jenny/mimi-checklist/releases/download/mac-2.6.2-win-0.2.2/MimiChecklist-macOS-arm64.dmg) |
| Windows 10 / 11 · x64 | [下载 Windows 版 0.2.2（ZIP）](https://github.com/ZhangJinyi-jenny/mimi-checklist/releases/download/mac-2.6.2-win-0.2.2/MimiChecklist-Windows-x64.zip) |

[所有版本](https://github.com/ZhangJinyi-jenny/mimi-checklist/releases) · [SHA-256 校验文件](https://github.com/ZhangJinyi-jenny/mimi-checklist/releases/download/mac-2.6.2-win-0.2.2/SHA256SUMS.txt) · [安装说明](https://zhangjinyi-jenny.github.io/mimi-checklist/#download)
<!-- /downloads -->

- **Mac**　[新手安装图解（可保存）](assets/mac-install.png)　打开 DMG，把喵喵清单拖入「应用程序」。测试版未经 Apple 公证。
- **Windows**　[新手安装图解（可保存）](assets/windows-install.png)　右键 ZIP 选择「全部提取」，打开 Mimi-Windows 文件夹里的「喵喵清单.exe」。需要 .NET Framework 4.8 和 WebView2。测试版未签名，仍待 Windows 真机验证。

更新前请备份。系统拦截时请停止安装，保留安全保护。GitHub 的 Source code 压缩包只包含网页演示。安装桌面应用请使用上面的 DMG 或 ZIP 链接。

## 从一个很具体的问题开始

做研究和准备汇报时，临时任务经常夹在聊天里。我想在手头的窗口旁边就能记上一笔。最初我只做了一张能收起的桌面清单，真正用起来后发现，更容易漏掉的是昨天没做完、今天又看不到的那件事。

**我的工作**　从实际使用场景出发，定义需求和交互规则，设计新手引导，借助 AI 实现双端原型并逐版验收，准备首轮好友内测。

## 我做了哪些取舍

| 使用场景 | 设计选择 | 可以怎么验证 |
| --- | --- | --- |
| 临时收到几件事 | Mac 快捷记录可拆分多行，解析日期后先预览 | 粘贴三条包含不同日期的事项，检查能否在保存前纠正日期 |
| 昨天有事没做完 | 逐项选择顺延，保留原日或移到今天 | 只挑选其中一条，检查其他事项有没有被改动 |
| 今天安排不下，后来又做完了 | 将明天的副本与原事项关联，今天完成后只撤回明天未完成的副本 | 在网页演示中点「明天 ↗」，再勾选今天这条，切到明天核对 |
| 周末既想交周报，也想分享进展 | 工作报告可列明细，分享卡可隐藏任务名 | 对照报告与成就卡，检查是否暴露私密任务 |

<p align="center"><img src="assets/capture.png" width="43%" alt="快速记录预览">　<img src="assets/week.png" width="44%" alt="周报预览"></p>

## 怎么判断它有没有用

新手引导曾出现「文字教用户双击，但左侧示例无法操作」的问题。我把编辑、拖动、日期切换等动作拆成练习，练习数据与正式清单隔离。下一步要观察用户能否在没有指导的情况下，独立记下并完成第一条真实待办。

<p align="center"><img src="assets/tutorial.png" width="60%" alt="互动引导示例">　<img src="assets/card.png" width="31%" alt="隐藏任务明细的成就卡"></p>

桌面版在「齿轮 → 评分与反馈」预览后可直接提交，低分和未打分的具体留言同样可参加限定伙伴审核。留存统计独立选择、默认关闭。开启后，仅在新增或完成待办时按日记录平台和随机安装编号，不上传待办原文。以首次活跃为起点，观察次日和第七日回访，排除单纯开机自启。

在线作品集统计可见页面加载次数，不分配访客编号。两端下载量分别取自 GitHub Releases 的安装包计数，含重复下载和验收下载。所有用户反馈与留存结果仅供开发者查看。

## 版本与范围

- **macOS 2.6.2**　Swift / AppKit，支持桌面贴边、快捷记录、专注计时、工作报告和可选备忘录归档。
- **Windows 0.2.2**　C# / WinForms / WebView2，已完成内测构建和界面模拟测试，仍待真机验证。
- **网页演示**　使用独立的 HTML、CSS 和 JavaScript 模拟核心交互。刷新即重置，无需登录。所有截图使用示例数据。

本仓库公开产品设计和网页演示源码，桌面测试版通过 [GitHub Releases](https://github.com/ZhangJinyi-jenny/mimi-checklist/releases) 提供下载。桌面客户端源码、用户记录和后台工具不公开。项目代码与原创角色素材保留所有权利。
