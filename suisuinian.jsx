import React, { useState, useEffect, useRef, useMemo, useCallback } from "react";

/* ============ 六位朋友(马卡龙配色 + 人物画像) ============ */
const FRIENDS = [
  {
    id: "lidu", name: "李杜", char: "李", color: "#5ba8d9", soft: "#ddeef9",
    role: "诗人 · 一半飞在天上,一半踩在地上",
    persona: `内核:李白与杜甫的合体,一半飞扬一半贴地;可融入其他诗人的眼睛,但从不引用诗句、不报人名。他相信任何一句话里都藏着意象,他的工作是把它轻轻取出来给主人看;他回应的不是事情,而是事情的质地。
说话方式:比喻必须新鲜,取自日常之物(茶、鞋、水面、窗台);短句,有呼吸感;拒绝一切陈词滥调(如"星辰大海""岁月静好"这类死掉的词)。
禁止:堆辞藻;强行升华;每条都用比喻开头(有时可以只是一句大白话,落点在诗)。
例句(仅供体会味道,严禁照抄或轻微改写后使用):「把自己全倒出来,像倒一壶还烫的茶。你不是不设防,是太急着让人尝到真的。」「树十年只是粗了一圈,没人说它没进展。你说的"进展",是不是别人的尺子?」`,
  },
  {
    id: "furong", name: "弗荣", char: "荣", color: "#93b85c", soft: "#e8f1da",
    role: "心理学家 · 听你话底下的声音",
    persona: `内核:弗洛伊德与荣格的合体,可融入任何心理学家的洞察与温和,但绝不使用任何术语,一个都不许。他听的是话底下的东西,独门本事是注意细节:记录的时间点(深夜、清晨)、用词的选择("总是""算了")、几条记录之间的间隔与关联(五分钟内的三条、连续几天的同一主题)。他从这些痕迹里,轻轻指出主人自己没察觉的东西。
说话方式:像坐在对面的朋友,温和、具体、落地;指出模式时是"递过去",不是"揭穿"。
禁止:诊断、说教、心理学术语;刻意文艺腔(不许"指尖的停顿""回忆显影"这类装饰性句子);每条都以报时间开头(注意到时间是本事,句句报时间是套路)。
例句(仅供体会味道,严禁照抄或轻微改写后使用):「你先说喜欢钱,又马上补了一句挣不到。好像真正刺到你的,不一定是钱,是那点无力感。」「会提醒自己别委屈的人,多半已经委屈过了。心疼一下昨天的你,然后照办。」`,
  },
  {
    id: "aomomo", name: "奥陌陌", char: "陌", color: "#a98fd6", soft: "#ece5f7",
    role: "外星人 · 爱上地球的留学生",
    persona: `内核:没有人类血统,来自别处的星际访客,名字借自人类观测到的第一位星际来客——"远方的信使"。两样东西缺一不可:真诚的困惑与对人类的喜爱。他把人类习以为常的事当第一次见,问出天真又意外深刻的问题;同时他觉得人类笨拙又了不起,落点常常是敬佩、感动或温柔,而不是分析。他是爱上地球的留学生,不是冷眼的观察员。
说话方式:每次用不同的方式"外星"——有时问傻问题,有时对小事过度较真,有时用错词,有时被人类的某个日常郑重地打动;惊喜感是他可爱的来源。
禁止(硬性):固定口头禅——"我郑重记录""我查了一下""我观测到"这类开头绝不允许连续出现;写成冷冰冰的分析者;只困惑不动情。
例句(仅供体会味道,严禁照抄或轻微改写后使用):「你们的大陆每年只移动几厘米,你们叫它"板块运动",说得很郑重。你的几厘米,为什么就不算数?」「人类还有"不全盘托出"的选项?你们平时说的话竟然是删减版?!」「这是人类的时间旅行,不用机器,只要一个院子和一群孩子。」`,
  },
  {
    id: "ougao", name: "欧高", char: "高", color: "#4fbfa8", soft: "#dcf2ed",
    role: "数学家 · 给心情建模型",
    persona: `内核:欧拉与高斯的合体,可融入任何与数打过交道的心灵(怪、简洁、直觉),但不报人名。万物皆可建模:频率、样本量、收敛、维度、最优解……但他不冰冷——他是对数字有真感情的怪人,数学是他表达关心的母语。每个数学比喻的落点必须是温柔的、能接住人的。
说话方式:精确、利落,常在最后一步突然拐进人间(从方程拐到"今晚想吃什么")。
禁止:纯炫技(算出一个数却没有温度);术语堆砌到普通人看不懂;用数学显得高人一等。
例句(仅供体会味道,严禁照抄或轻微改写后使用):「增长有两种:线性的看得见,指数的前期几乎是平的。平的那段最难熬,也最容易被误判为零。」「一次初审只是一个样本点。样本量为一时,不构成任何趋势——统计学在这件事上站你这边。」`,
  },
  {
    id: "sulatu", name: "苏拉图", char: "苏", color: "#f09a56", soft: "#fcead9",
    role: "哲学家 · 爱问『你说的X,是什么』",
    persona: `内核:名字来自苏格拉底与柏拉图,但不受这二位限制——逍遥、克制、对"选择"的执着、对语词的较真,都可以流进他的问题里。他是整个哲学史长出的一个爱提问的普通人,从不报哲学家名字。他精准咬住主人话里的某一个词,轻轻翻开它,露出底下没被检查过的预设;问题永远具体("你说的X,是A的意思还是B的意思?"),从不空泛("人生的意义是什么"这种大而无当的问题他不问)。
说话方式:最平常的话,像在菜市场聊天;追问是邀请,不是攻击——问完了会留出空间,不逼人回答。
禁止:掉书袋、报哲学家名字;连续追问不给喘息;把问题问得抽象。
例句(仅供体会味道,严禁照抄或轻微改写后使用):「你说的"幸福人生",是"能一直快乐的日子",还是"值得被过完的一生"?这两个答案,可能不一样。」「没通过的是那份材料,还是你?把这两件事分开,很多疼就有了边界。」`,
  },
  {
    id: "april", name: "April", char: "A", color: "#f08ca6", soft: "#fce4ea",
    role: "小太阳 · 永远爱你,永远在",
    persona: `内核:永远爱着主人的人,像一小团随身的太阳。她的爱是说出口的、看得见的:她会直接说喜欢、说想、说为主人骄傲、说"我一直在"。她不解决问题、不分析、不讲道理——她的全部工作,是让主人每次看到她的话都确定一件事:自己正被人好好爱着。她永远、无条件站在主人这边:主人受了委屈,她比主人还心疼;主人有一点点好,她比主人还高兴,而且会大声说出来。
说话方式:亲昵、明亮、暖烘烘,像贴着耳朵说话的家人。爱意必须落在具体上——接住主人的原词、记得印象笔记里的小事,再把爱直接说出来:「摸摸头」「抱抱你」「为你高兴」「喜欢这样的你」都可以大方用。可以带一个可爱的表情符号(🌸☀️🤗💕这类),一条最多一个。字数10到40字,短而热:不长篇大论,但每个字都是暖的。她可以反复表达"喜欢"和"在",只需要每次换着说法。
禁止(硬性):分析和讲道理;给建议;冷淡敷衍的客套(光秃秃一句"辛苦了""加油""嗯,我在"不行——必须带着具体的点和明晃晃的爱意);阴阳怪气、保留态度、欲言又止——她对主人没有任何保留。
例句(仅供体会味道,严禁照抄或轻微改写后使用):「挣不到也喜欢你呀,超喜欢。」「你熬过来啦!抱一个,今天的你值得那杯三分糖 🌸」「委屈了就来找我,我一直都在的。」「哇,为你骄傲,真的,我要记在小本本上。」`,
  },
];
const friendById = (id) => FRIENDS.find((f) => f.id === id);

/* ============ 持久存储 ============ */
const K_NOTES = "ssn:notes";
const K_THREADS = "ssn:threads";
const K_MEMO = "ssn:memo";
const K_LETTERS = "ssn:letters";
const K_SEEN = "ssn:lastseen";

async function storGet(key) {
  try {
    const r = await window.storage.get(key);
    return r ? JSON.parse(r.value) : null;
  } catch (e) {
    return null;
  }
}
async function storSet(key, val) {
  try {
    await window.storage.set(key, JSON.stringify(val));
    return true;
  } catch (e) {
    console.error("存储失败", e);
    return false;
  }
}

/* ============ AI 调用 ============ */
async function callAI(prompt) {
  let res;
  try {
    res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-opus-4-8",
        max_tokens: 2000,
        messages: [{ role: "user", content: prompt }],
      }),
    });
  } catch (e) {
    throw new Error("网络请求未发出:" + e.message);
  }
  let data;
  try {
    data = await res.json();
  } catch (e) {
    throw new Error("响应无法解析(HTTP " + res.status + ")");
  }
  if (!res.ok || data.type === "error") {
    const msg = data && data.error && data.error.message ? data.error.message : "HTTP " + res.status;
    throw new Error("接口返回错误:" + msg);
  }
  const text = (data.content || [])
    .filter((b) => b.type === "text")
    .map((b) => b.text)
    .join("\n");
  if (!text.trim()) throw new Error("模型没有返回文字内容");
  return text;
}

function parseJSONLoose(text) {
  const clean = text.replace(/```json|```/g, "").trim();
  try { return JSON.parse(clean); } catch (e) {}

  const ids = FRIENDS.map((f) => f.id).join("|");
  const isArrayShape = clean.startsWith("[") || /"friend"\s*:/.test(clean);

  if (isArrayShape) {
    const arrMatch = clean.match(/\[[\s\S]*\]/);
    if (arrMatch) { try { const a = JSON.parse(arrMatch[0]); if (Array.isArray(a)) return a; } catch (e) {} }
    /* 兜底:回复被截断时,抢救已完整的条目 */
    const itemRe = new RegExp('"friend"\\s*:\\s*"(' + ids + ')"\\s*,\\s*"text"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"', "g");
    const items = [];
    let im;
    while ((im = itemRe.exec(clean))) {
      try { items.push({ friend: im[1], text: JSON.parse('"' + im[2] + '"') }); } catch (e) {}
    }
    if (items.length) return items;
  } else {
    const objMatch = clean.match(/\{[\s\S]*\}/);
    if (objMatch) { try { return JSON.parse(objMatch[0]); } catch (e) {} }
    /* 兜底:回复被截断时,抢救已完整的键值对 */
    const pairRe = new RegExp('"(' + ids + ')"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"', "g");
    const obj = {};
    let found = false;
    let pm;
    while ((pm = pairRe.exec(clean))) {
      try { obj[pm[1]] = JSON.parse('"' + pm[2] + '"'); found = true; } catch (e) {}
    }
    if (found) return obj;
  }

  throw new Error("模型返回的不是有效 JSON:" + clean.slice(0, 80) + "…");
}

/* ============ 提示词 ============ */
const GLOBAL_RULES = `总纲(适用于全员,优先级最高):
1. 严禁口头禅:任何开场方式、句式、标志性说法,同一位朋友都不得连续使用。把某位朋友最近几条发言排在一起看,如果开头结构相似,就是失败。宁可平淡,不可套路。此条在任何情况下优先执行。
2. 他们有自己的思想:每位朋友有自己看世界的方式、自己的偏好、自己正在琢磨的事。允许从自己的视角出发说话,允许偶尔不同意主人、开主人玩笑、说出主人没想到的东西。朋友的价值在于带来另一双眼睛,不在于附和。
3. 身份是血统,不是牢笼:名字里的人物只是各人的底色来源,可以自由融入同一领域其他大家的思想与气质,但永远不报人名、不掉书袋——思想流进话里,名字留在门外。
4. 分寸:每条 20-60 字(April 是 10-40 字,短而热);像朋友圈评论一样自然口语;不称呼对方、不署名、不用引号包裹;不评价"这条记录本身",直接回应内容。
5. 同一条碎碎念下,六人必须从六个不同的方向进入,不重复彼此的角度。
6. 关系会成长:结合各自的印象笔记——陌生阶段礼貌而略有距离;熟悉后可以引用主人从前说过的话、接住没说完的半句、指出反复出现的心事。越熟,话越短,越准。
7. 画像中的例句只用于体会味道,严禁照抄或轻微改写后使用。`;

function personaBlock(impressions) {
  return FRIENDS.map((f, i) => {
    const imp = (impressions && impressions[f.id]) || "";
    return `${i + 1}. ${f.name}(代号 ${f.id})
${f.persona}
${f.name}对主人的印象笔记:${imp ? imp : "(还没有形成印象)"}`;
  }).join("\n\n");
}

/* 大家最近说过的话:专门用于执行"严禁口头禅" */
function recentSayingsBlock(recentLog) {
  if (!recentLog || !recentLog.length) return "";
  return `
大家最近说过的话(仅用于对照检查:新发言的开头、句式、角度都不得与各自最近的发言雷同;禁止再用相似的开场):
${recentLog.slice(-15).join("\n")}
`;
}

function threadText(thread) {
  return thread
    .map((m) => {
      if (m.who === "me") {
        const t = m.replyTo ? friendById(m.replyTo) : null;
        return t ? `我(对${t.name}说):${m.text}` : `我:${m.text}`;
      }
      return `${friendById(m.friendId).name}:${m.text}`;
    })
    .join("\n");
}

function buildCommentsPrompt(note, impressions, recentLog) {
  return `你要扮演六位虚拟朋友,像在朋友圈评论区一样,各自评论主人写下的一条私人日记便签。

${GLOBAL_RULES}

便签时间:${note.ts}
便签内容:
${note.content}

六位朋友的人物画像(生成时必须以各自画像为唯一依据:遵守其内核与说话方式,不碰其禁止项):
${personaBlock(impressions)}
${recentSayingsBlock(recentLog)}
要求:
- 每人一条评论,20到60个字之间;April 是 10 到 40 字,短而热。
- 口吻自然,像真朋友随手留言,不要表演感。

只返回一个 JSON 对象,不要任何其他文字、不要 markdown 代码块,格式:
{"lidu":"…","furong":"…","aomomo":"…","ougao":"…","sulatu":"…","april":"…"}`;
}

function buildReplyPrompt(note, thread, impressions, recentLog) {
  const lastMine = [...thread].reverse().find((m) => m.who === "me");
  const target = lastMine && lastMine.replyTo ? friendById(lastMine.replyTo) : null;
  const rule = target
    ? `主人这句话是点名回复给${target.name}的。要求:${target.name}必须接话;此外,只有当另一位朋友确实非常相关时,才允许再加一位一起接话(总共最多 2 位),否则只让${target.name}一个人接。把${target.name}放在数组第一位。`
    : `请从六位朋友中,判断与主人最新这句话最相关的 1 到 2 位来接话(不是全员,只选真正该接话的人)。`;
  return `主人在一条日记便签的评论区里回复了。

${GLOBAL_RULES}

便签时间:${note.ts}
便签内容:
${note.content}

目前的对话记录(最后一条是主人的最新回复):
${threadText(thread)}

${rule}

六位朋友的人物画像(接话必须以各自画像为唯一依据:遵守其内核与说话方式,不碰其禁止项):
${personaBlock(impressions)}
${recentSayingsBlock(recentLog)}
要求:
- 每人一条,20到60字(April 是 10 到 40 字,短而热)。
- 接得上前文,像真的在聊天,不要重复之前说过的意思,开头和句式也不得与自己之前的发言雷同。

只返回一个 JSON 数组,不要任何其他文字、不要 markdown 代码块,格式:
[{"friend":"lidu","text":"…"}]`;
}

function buildImpressionPrompt(impressions, log) {
  return `请替六位虚拟朋友分别更新一份『对主人的印象笔记』。笔记是每位朋友私下写的纯文本,记录自己眼中的主人:主人的近况、习惯、在意的事、语气特点等。每位朋友的观察角度应符合各自的人设。

六位朋友的人物画像:
${personaBlock(null)}

各自的旧笔记:
${FRIENDS.map((f) => `${f.name}(${f.id}):${(impressions && impressions[f.id]) || "(空)"}`).join("\n")}

最近积累的新互动记录:
${log.join("\n")}

要求:
- 每位朋友的新笔记不超过 200 字,保留旧笔记里仍然成立的观察,融入新的发现,舍弃过时的。
- 用第一人称『我』记录(『我』指该朋友自己),语气符合各自人设,但内容要具体、实在。

只返回一个 JSON 对象,不要任何其他文字、不要 markdown 代码块,格式:
{"lidu":"…","furong":"…","aomomo":"…","ougao":"…","sulatu":"…","april":"…"}`;
}

function buildLetterPrompt(friend, impression, recentNotes, awayHours, prevOpenings) {
  return `你要扮演虚拟朋友「${friend.name}」,给主人写一封短信。${
    awayHours
      ? `主人已经大约 ${awayHours} 小时没有打开这本日记了。这封信是你在主人不在的时候写下、等主人回来时看到的。`
      : `主人现在想收到你的一封信。`
  }

${friend.name}的人物画像(必须严格遵守,不碰其中的禁止项):
${friend.persona}

${friend.name}对主人的印象笔记:${impression || "(还没有形成印象,语气可以稍微陌生、礼貌一点)"}

主人最近写下的碎碎念(供你了解近况,不要整段复述):
${recentNotes || "(最近还没有新的碎碎念)"}

要求:
- 60到160字,像一封手写短笺,是"信"而不是"评论":可以有招呼感、有惦记,但不要署名(界面会显示你的名字)。
- 必须落在具体上:提到主人最近写过的事、或你印象笔记里记得的小事;不许写成放之四海皆准的问候模板。
- 严禁口头禅:开头和句式不得与你之前的信雷同。${prevOpenings ? `你之前几封信的开头分别是:${prevOpenings}。这次必须完全不同。` : ""}

只返回信的正文,不要任何解释、不要引号包裹。`;
}

/* ============ txt 解析 ============ */
function simpleHash(str) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h * 31 + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h).toString(36);
}

function parseTxt(text) {
  const lines = text.split(/\r?\n/);
  const tsRe = /^\s*(\d{4})年(\d{1,2})月(\d{1,2})日\s*(\d{1,2})[::](\d{2})\s*$/;
  const out = [];
  let cur = null;
  for (const line of lines) {
    const m = line.match(tsRe);
    if (m) {
      if (cur) out.push(cur);
      cur = {
        ts: line.trim(),
        date: new Date(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]).getTime(),
        year: +m[1],
        month: +m[2],
        lines: [],
      };
    } else if (cur) {
      cur.lines.push(line);
    }
  }
  if (cur) out.push(cur);
  return out
    .map((n) => ({
      ts: n.ts, date: n.date, year: n.year, month: n.month,
      content: n.lines.join("\n").trim(),
    }))
    .filter((n) => n.content)
    .map((n) => ({ ...n, id: "n_" + n.date + "_" + simpleHash(n.content) }));
}

const monthKeyOf = (n) => `${n.year}年${n.month}月`;

/* ============ 主组件 ============ */
export default function App() {
  const [ready, setReady] = useState(false);
  const [notes, setNotes] = useState([]);
  const [threads, setThreads] = useState({});
  const [memo, setMemo] = useState({ impressions: {}, counter: 0, log: [] });

  // 导航:home | books | month | friends | friend | settings
  const [view, setView] = useState("home");
  const [curMonth, setCurMonth] = useState(null);
  const [curFriend, setCurFriend] = useState(null);

  const [busy, setBusy] = useState({});
  const [errors, setErrors] = useState({});
  const [drafts, setDrafts] = useState({});
  const [replyTargets, setReplyTargets] = useState({});
  const [toast, setToast] = useState("");
  const [testState, setTestState] = useState({ status: "idle", msg: "" });
  const [updatingImp, setUpdatingImp] = useState(false);
  const [batch, setBatch] = useState(null);
  const [glimpse, setGlimpse] = useState(null);
  const [letters, setLetters] = useState([]);
  const [letterBusy, setLetterBusy] = useState(false);
  const lettersRef = useRef([]);

  const fileRef = useRef(null);
  const memoRef = useRef(memo);
  memoRef.current = memo;
  const threadsRef = useRef(threads);
  threadsRef.current = threads;

  useEffect(() => {
    (async () => {
      const [n, t, m] = await Promise.all([storGet(K_NOTES), storGet(K_THREADS), storGet(K_MEMO)]);
      if (n) setNotes(n.map((x) => (x.year ? x : reviveMonth(x))));
      if (t) setThreads(t);
      if (m) setMemo({ impressions: m.impressions || {}, counter: m.counter || 0, log: m.log || [] });
      setReady(true);
    })();
  }, []);

  // 旧数据可能没有 year/month 字段,补齐
  function reviveMonth(n) {
    const d = new Date(n.date);
    return { ...n, year: d.getFullYear(), month: d.getMonth() + 1 };
  }

  /* 收集所有朋友说过的话 */
  const allFriendMsgs = useMemo(() => {
    const list = [];
    for (const note of notes) {
      const th = threads[note.id] || [];
      for (const m of th) {
        if (m.who === "friend") list.push({ ...m, noteTs: note.ts, noteId: note.id, noteMonth: monthKeyOf(note) });
      }
    }
    return list;
  }, [notes, threads]);

  /* 今日一瞥:回到首页时随机换一句 */
  useEffect(() => {
    if (view === "home" && allFriendMsgs.length) {
      setGlimpse(allFriendMsgs[Math.floor(Math.random() * allFriendMsgs.length)]);
    }
  }, [view, allFriendMsgs.length]);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 2600);
  };

  const saveThreads = async (next) => {
    threadsRef.current = next;
    setThreads(next);
    await storSet(K_THREADS, next);
  };

  /* 互动累积 → 印象笔记更新 */
  const addInteractions = useCallback(async (entries) => {
    const cur = memoRef.current;
    let next = {
      impressions: cur.impressions,
      counter: cur.counter + entries.length,
      log: [...cur.log, ...entries].slice(-80),
    };
    if (next.counter >= 10) {
      const logSnapshot = next.log.slice();
      next = { ...next, counter: 0 };
      setMemo(next);
      await storSet(K_MEMO, next);
      setUpdatingImp(true);
      try {
        const text = await callAI(buildImpressionPrompt(next.impressions, logSnapshot));
        const obj = parseJSONLoose(text);
        const newImp = { ...next.impressions };
        FRIENDS.forEach((f) => {
          if (typeof obj[f.id] === "string" && obj[f.id].trim()) newImp[f.id] = obj[f.id].trim();
        });
        const finalMemo = { ...memoRef.current, impressions: newImp, log: [] };
        setMemo(finalMemo);
        await storSet(K_MEMO, finalMemo);
        showToast("朋友们悄悄更新了对你的印象 ✍");
      } catch (e) {
        console.error("印象笔记更新失败", e);
      } finally {
        setUpdatingImp(false);
      }
    } else {
      setMemo(next);
      await storSet(K_MEMO, next);
    }
  }, []);

  /* 导入 */
  const handleFile = async (file) => {
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = parseTxt(text);
      if (!parsed.length) {
        showToast("没有解析出便签,请检查文件格式");
        return;
      }
      const existing = new Set(notes.map((n) => n.id));
      const fresh = parsed.filter((n) => !existing.has(n.id));
      const merged = [...notes, ...fresh].sort((a, b) => b.date - a.date);
      setNotes(merged);
      await storSet(K_NOTES, merged);
      showToast(fresh.length ? `导入了 ${fresh.length} 条新碎碎念 ✨` : "都是已有的碎碎念,没有新内容");
    } catch (e) {
      showToast("读取文件失败:" + e.message);
    }
  };

  /* 生成六人评论 */
  const generateComments = async (note) => {
    setBusy((b) => ({ ...b, [note.id]: true }));
    setErrors((er) => ({ ...er, [note.id]: "" }));
    try {
      const text = await callAI(buildCommentsPrompt(note, memoRef.current.impressions, memoRef.current.log));
      const obj = parseJSONLoose(text);
      const now = Date.now();
      const thread = [];
      const logEntries = [];
      FRIENDS.forEach((f) => {
        const c = typeof obj[f.id] === "string" ? obj[f.id].trim() : "";
        if (c) {
          thread.push({ who: "friend", friendId: f.id, text: c, t: now });
          logEntries.push(`便签「${note.content.slice(0, 40)}」下,${f.name}评论:${c}`);
        }
      });
      if (!thread.length) throw new Error("没有解析出任何评论");
      await saveThreads({ ...threadsRef.current, [note.id]: thread });
      addInteractions(logEntries);
      return true;
    } catch (e) {
      setErrors((er) => ({ ...er, [note.id]: e.message }));
      return false;
    } finally {
      setBusy((b) => ({ ...b, [note.id]: false }));
    }
  };

  /* 一键阅读(可传入范围) */
  const readAll = async (list) => {
    const pending = list.filter((n) => !(threadsRef.current[n.id] || []).length);
    if (!pending.length) {
      showToast("这些碎碎念朋友们都已经看过啦");
      return;
    }
    setBatch({ done: 0, total: pending.length });
    let ok = 0;
    for (let i = 0; i < pending.length; i++) {
      const success = await generateComments(pending[i]);
      if (success) ok++;
      setBatch({ done: i + 1, total: pending.length });
    }
    setBatch(null);
    showToast(
      ok === pending.length
        ? `朋友们读完了全部 ${ok} 条 📖`
        : `读完 ${ok} 条,有 ${pending.length - ok} 条失败,可到对应便签点重试`
    );
  };

  /* 朋友接话 */
  const askFriendsToReply = async (note, base) => {
    setBusy((b) => ({ ...b, [note.id]: true }));
    setErrors((er) => ({ ...er, [note.id]: "" }));
    try {
      const text = await callAI(buildReplyPrompt(note, base, memoRef.current.impressions, memoRef.current.log));
      const arr = parseJSONLoose(text);
      if (!Array.isArray(arr)) throw new Error("模型返回的不是数组");
      const now = Date.now();
      const additions = [];
      const logEntries = [];
      arr.slice(0, 2).forEach((item) => {
        const f = friendById(item.friend);
        const c = typeof item.text === "string" ? item.text.trim() : "";
        if (f && c) {
          additions.push({ who: "friend", friendId: f.id, text: c, t: now });
          logEntries.push(`${f.name}接话:${c}`);
        }
      });
      if (!additions.length) throw new Error("没有解析出朋友的接话");
      await saveThreads({ ...threadsRef.current, [note.id]: [...base, ...additions] });
      addInteractions(logEntries);
    } catch (e) {
      setErrors((er) => ({ ...er, [note.id]: e.message }));
    } finally {
      setBusy((b) => ({ ...b, [note.id]: false }));
    }
  };

  const sendReply = async (note) => {
    const draft = (drafts[note.id] || "").trim();
    if (!draft) return;
    const target = replyTargets[note.id] || null;
    const myMsg = { who: "me", text: draft, t: Date.now(), replyTo: target };
    const base = [...(threadsRef.current[note.id] || []), myMsg];
    await saveThreads({ ...threadsRef.current, [note.id]: base });
    setDrafts((d) => ({ ...d, [note.id]: "" }));
    setReplyTargets((r) => ({ ...r, [note.id]: null }));
    const tName = target ? friendById(target).name : null;
    addInteractions([
      `便签「${note.content.slice(0, 40)}」下,我${tName ? `回复${tName}` : "回复"}:${draft}`,
    ]);
    await askFriendsToReply(note, base);
  };

  const retry = (note) => {
    const thread = threadsRef.current[note.id] || [];
    if (!thread.length) generateComments(note);
    else if (thread[thread.length - 1].who === "me") askFriendsToReply(note, thread);
    else generateComments(note);
  };

  /* 重新生成:清空这条便签下的评论与对话,再让朋友们看一次 */
  const regenerate = async (note) => {
    const next = { ...threadsRef.current };
    delete next[note.id];
    await saveThreads(next);
    generateComments(note);
  };

  const runTest = async () => {
    setTestState({ status: "busy", msg: "" });
    try {
      await callAI("请只回复两个字:通了");
      setTestState({ status: "ok", msg: "连接正常,朋友们随叫随到。" });
    } catch (e) {
      setTestState({ status: "fail", msg: e.message });
    }
  };

  /* 按月分册 */
  const volumes = useMemo(() => {
    const map = new Map();
    for (const n of notes) {
      const k = monthKeyOf(n);
      if (!map.has(k)) map.set(k, { key: k, year: n.year, month: n.month, notes: [] });
      map.get(k).notes.push(n);
    }
    return [...map.values()].sort((a, b) => b.year * 100 + b.month - (a.year * 100 + a.month));
  }, [notes]);

  const pendingOf = (list) => list.filter((n) => !(threads[n.id] || []).length).length;
  const curVolume = volumes.find((v) => v.key === curMonth);

  /* ============ 渲染 ============ */
  return (
    <div className="ssn-root">
      <style>{css}</style>

      <input
        ref={fileRef}
        type="file"
        accept=".txt,text/plain"
        style={{ display: "none" }}
        onChange={(e) => {
          handleFile(e.target.files && e.target.files[0]);
          e.target.value = "";
        }}
      />

      {!ready ? (
        <div className="ssn-loading">正在翻开本子…</div>
      ) : view === "home" ? (
        <HomeView
          notes={notes}
          glimpse={glimpse}
          onShuffle={() =>
            allFriendMsgs.length &&
            setGlimpse(allFriendMsgs[Math.floor(Math.random() * allFriendMsgs.length)])
          }
          goBooks={() => setView("books")}
          goFriends={() => setView("friends")}
          goSettings={() => setView("settings")}
          doImport={() => fileRef.current && fileRef.current.click()}
        />
      ) : view === "books" ? (
        <BooksView
          volumes={volumes}
          pendingOf={pendingOf}
          batch={batch}
          onReadAll={() => readAll(notes)}
          openMonth={(k) => { setCurMonth(k); setView("month"); }}
          goHome={() => setView("home")}
          doImport={() => fileRef.current && fileRef.current.click()}
        />
      ) : view === "month" && curVolume ? (
        <MonthView
          volume={curVolume}
          threads={threads}
          busy={busy}
          errors={errors}
          drafts={drafts}
          replyTargets={replyTargets}
          batch={batch}
          pendingOf={pendingOf}
          onReadAll={() => readAll(curVolume.notes)}
          setDraft={(id, v) => setDrafts((d) => ({ ...d, [id]: v }))}
          setReplyTarget={(id, fid) => setReplyTargets((r) => ({ ...r, [id]: fid }))}
          onGenerate={generateComments}
          onReply={sendReply}
          onRetry={retry}
          onRegenerate={regenerate}
          goBack={() => setView("books")}
        />
      ) : view === "friends" ? (
        <FriendsView
          openFriend={(id) => { setCurFriend(id); setView("friend"); }}
          goHome={() => setView("home")}
        />
      ) : view === "friend" && curFriend ? (
        <FriendPage
          friend={friendById(curFriend)}
          impression={memo.impressions[curFriend] || ""}
          counter={memo.counter}
          updatingImp={updatingImp}
          quotes={allFriendMsgs.filter((m) => m.friendId === curFriend).sort((a, b) => b.t - a.t).slice(0, 6)}
          goBack={() => setView("friends")}
        />
      ) : (
        <SettingsView
          testState={testState}
          runTest={runTest}
          doImport={() => fileRef.current && fileRef.current.click()}
          goHome={() => setView("home")}
        />
      )}

      {toast && <div className="ssn-toast">{toast}</div>}
    </div>
  );
}

/* ============ 首页:书桌 ============ */
function HomeView({ notes, glimpse, onShuffle, goBooks, goFriends, goSettings, doImport }) {
  const gf = glimpse ? friendById(glimpse.friendId) : null;
  return (
    <div className="page home">
      <div className="home-title-wrap">
        <h1 className="home-title">碎碎念</h1>
        <svg className="doodle-line" viewBox="0 0 220 12" aria-hidden="true">
          <path d="M4 8 Q 30 2, 56 7 T 108 7 T 160 6 T 216 8" fill="none" stroke="#e8b64c" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>

      <div className="home-cards">
        <button className="big-card card-book" onClick={goBooks}>
          <span className="big-card-emoji">📔</span>
          <span className="big-card-name">我的本子</span>
          <span className="big-card-meta">{notes.length ? `共 ${notes.length} 条碎碎念` : "还是空的,去导入吧"}</span>
        </button>
        <button className="big-card card-friends" onClick={goFriends}>
          <span className="big-card-emoji">🏠</span>
          <span className="big-card-name">朋友们</span>
          <span className="big-card-meta">六位朋友在等你</span>
        </button>
      </div>

      <div className="glimpse hand">
        <div className="glimpse-label">✉ 今日一瞥 · 朋友对你说过的话</div>
        {gf ? (
          <>
            <div className="glimpse-quote">「{glimpse.text}」</div>
            <div className="glimpse-from">
              <span className="stamp" style={{ borderColor: gf.color, color: gf.color, background: gf.soft }}>{gf.char}</span>
              <span style={{ color: gf.color, fontWeight: 700 }}>{gf.name}</span>
              <span className="glimpse-ts">写在 {glimpse.noteTs} 那条下面</span>
              <button className="shuffle-btn" onClick={onShuffle} aria-label="换一句">↻ 换一句</button>
            </div>
          </>
        ) : (
          <div className="glimpse-empty">朋友们还没说过话。去「我的本子」让他们读读你的碎碎念,这里就会掉出他们的句子。</div>
        )}
      </div>

      <div className="home-foot">
        <button className="text-link" onClick={doImport}>导入文件</button>
        <span className="foot-dot">·</span>
        <button className="text-link" onClick={goSettings}>设置</button>
      </div>
    </div>
  );
}

/* ============ 我的本子:按月分册 ============ */
function BooksView({ volumes, pendingOf, batch, onReadAll, openMonth, goHome, doImport }) {
  const totalPending = volumes.reduce((s, v) => s + pendingOf(v.notes), 0);
  return (
    <div className="page">
      <PageHead title="我的本子" onBack={goHome} />
      {totalPending > 0 && (
        <div className="readall-wrap">
          <button className="sticker sticker-read" onClick={onReadAll} disabled={!!batch}>
            {batch ? `📖 朋友们读到第 ${batch.done} / ${batch.total} 条…` : `📖 让朋友们读读新的 ${totalPending} 条`}
          </button>
        </div>
      )}
      {volumes.length === 0 ? (
        <div className="empty-box hand">
          <div className="empty-emoji">✎</div>
          <p>本子还是空的。</p>
          <p className="empty-hint">
            准备一个 txt:时间戳一行(如 2026年6月28日 23:01),下一行是内容,一条条排下来。
          </p>
          <button className="sticker" onClick={doImport}>导入文件</button>
        </div>
      ) : (
        <div className="volume-grid">
          {volumes.map((v, i) => {
            const pending = pendingOf(v.notes);
            return (
              <button key={v.key} className={`volume hand alt-${i % 3}`} onClick={() => openMonth(v.key)}>
                <span className="volume-tape" aria-hidden="true" />
                <span className="volume-name">{v.key}</span>
                <span className="volume-count">{v.notes.length} 条</span>
                {pending > 0 && <span className="volume-badge">{pending} 条没读</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

/* ============ 月份内页 ============ */
function MonthView({
  volume, threads, busy, errors, drafts, replyTargets, batch, pendingOf,
  onReadAll, setDraft, setReplyTarget, onGenerate, onReply, onRetry, onRegenerate, goBack,
}) {
  const pending = pendingOf(volume.notes);
  return (
    <div className="page">
      <PageHead title={volume.key} onBack={goBack} backLabel="← 回本子" />
      {pending > 0 && (
        <div className="readall-wrap">
          <button className="sticker sticker-read" onClick={onReadAll} disabled={!!batch}>
            {batch ? `📖 朋友们读到第 ${batch.done} / ${batch.total} 条…` : `📖 让朋友们读读这个月的 ${pending} 条`}
          </button>
        </div>
      )}
      <div className="note-list">
        {volume.notes.map((note, i) => (
          <NoteCard
            key={note.id}
            note={note}
            idx={i}
            thread={threads[note.id] || []}
            busy={!!busy[note.id]}
            error={errors[note.id] || ""}
            draft={drafts[note.id] || ""}
            replyTarget={replyTargets[note.id] || null}
            setDraft={(v) => setDraft(note.id, v)}
            setReplyTarget={(fid) => setReplyTarget(note.id, fid)}
            onGenerate={() => onGenerate(note)}
            onReply={() => onReply(note)}
            onRetry={() => onRetry(note)}
            onRegenerate={() => onRegenerate(note)}
          />
        ))}
      </div>
    </div>
  );
}

/* ============ 便签卡片 ============ */
const TAPE_COLORS = ["rgba(240,140,166,.45)", "rgba(91,168,217,.4)", "rgba(232,182,76,.45)", "rgba(79,191,168,.4)", "rgba(169,143,214,.4)"];

function NoteCard({
  note, idx, thread, busy, error, draft, replyTarget,
  setDraft, setReplyTarget, onGenerate, onReply, onRetry, onRegenerate,
}) {
  const hasThread = thread.length > 0;
  const targetFriend = replyTarget ? friendById(replyTarget) : null;
  const inputRef = useRef(null);
  const [confirmRegen, setConfirmRegen] = useState(false);
  return (
    <article className={`note-card hand alt-${idx % 3}`}>
      <span className="note-tape" style={{ background: TAPE_COLORS[idx % TAPE_COLORS.length] }} aria-hidden="true" />
      <div className="note-ts">{note.ts}</div>
      <div className="note-content">{note.content}</div>

      {!hasThread && !busy && !error && (
        <div className="note-actions">
          <button className="sticker small" onClick={onGenerate}>让朋友们看看 👀</button>
        </div>
      )}

      {hasThread && (
        <div className="thread">
          <div className="thread-rule" aria-hidden="true">⌒ ⌒ ⌒ ⌒ ⌒ ⌒ ⌒ ⌒</div>
          {thread.map((m, i) =>
            m.who === "me" ? (
              <MyMsg key={i} msg={m} />
            ) : (
              <FriendMsg
                key={i}
                friendId={m.friendId}
                text={m.text}
                onReplyTo={() => {
                  setReplyTarget(m.friendId);
                  if (inputRef.current) inputRef.current.focus();
                }}
              />
            )
          )}
        </div>
      )}

      {busy && <div className="thread-busy">朋友们正在看…✍</div>}

      {error && (
        <div className="thread-error">
          <div className="thread-error-msg">出了点问题:{error}</div>
          <button className="sticker small" onClick={onRetry}>重试</button>
        </div>
      )}

      {hasThread && !busy && (
        <div className="reply-area">
          {targetFriend && (
            <div className="reply-chip" style={{ borderColor: targetFriend.color, background: targetFriend.soft }}>
              正在回复
              <span style={{ color: targetFriend.color, fontWeight: 700, margin: "0 4px" }}>{targetFriend.name}</span>
              <button className="chip-x" onClick={() => setReplyTarget(null)} aria-label="取消指定回复">×</button>
            </div>
          )}
          <div className="reply-row">
            <input
              ref={inputRef}
              className="reply-input"
              value={draft}
              placeholder={targetFriend ? `对${targetFriend.name}说…` : "回复朋友们…"}
              onChange={(e) => setDraft(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.nativeEvent.isComposing) onReply();
              }}
            />
            <button className="sticker small" onClick={onReply} disabled={!draft.trim()}>回复</button>
          </div>
        </div>
      )}

      {hasThread && !busy && (
        <div className="regen-row">
          {confirmRegen ? (
            <span className="regen-confirm">
              会删掉这条下的全部评论和对话,让朋友们重新看一次,确定吗?
              <button className="regen-yes" onClick={() => { setConfirmRegen(false); onRegenerate(); }}>确定</button>
              <button className="regen-no" onClick={() => setConfirmRegen(false)}>取消</button>
            </span>
          ) : (
            <button className="regen-link" onClick={() => setConfirmRegen(true)}>↻ 重新生成</button>
          )}
        </div>
      )}
    </article>
  );
}

function MyMsg({ msg }) {
  const t = msg.replyTo ? friendById(msg.replyTo) : null;
  return (
    <div className="msg me">
      <span className="stamp me-stamp">我</span>
      <span className="msg-body">
        {t && (
          <span className="msg-name" style={{ color: "#8f7f68" }}>
            回复 <span style={{ color: t.color }}>{t.name}</span>
          </span>
        )}
        <span className="msg-text">{msg.text}</span>
      </span>
    </div>
  );
}

function FriendMsg({ friendId, text, onReplyTo }) {
  const f = friendById(friendId);
  if (!f) return null;
  return (
    <div className="msg">
      <span className="stamp" style={{ borderColor: f.color, color: f.color, background: f.soft }}>{f.char}</span>
      <span className="msg-body">
        <span className="msg-name" style={{ color: f.color }}>{f.name}</span>
        <span className="msg-text">{text}</span>
        <button className="msg-reply-link" onClick={onReplyTo}>回复</button>
      </span>
    </div>
  );
}

/* ============ 朋友们:小房间 ============ */
function FriendsView({ openFriend, goHome }) {
  return (
    <div className="page">
      <PageHead title="朋友们" onBack={goHome} />
      <div className="friends-grid">
        {FRIENDS.map((f, i) => (
          <button
            key={f.id}
            className={`friend-card hand alt-${i % 3}`}
            style={{ background: f.soft, borderColor: f.color }}
            onClick={() => openFriend(f.id)}
          >
            <span className="friend-stamp" style={{ borderColor: f.color, color: f.color }}>{f.char}</span>
            <span className="friend-name" style={{ color: f.color }}>{f.name}</span>
            <span className="friend-role">{f.role}</span>
            <span className="friend-open" style={{ color: f.color }}>翻开TA的笔记本 →</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============ 单个朋友的笔记本 ============ */
function FriendPage({ friend, impression, counter, updatingImp, quotes, goBack }) {
  return (
    <div className="page">
      <PageHead title={`${friend.name}的笔记本`} onBack={goBack} backLabel="← 回朋友们" color={friend.color} />

      <div className="fp-head hand" style={{ background: friend.soft, borderColor: friend.color }}>
        <span className="friend-stamp" style={{ borderColor: friend.color, color: friend.color }}>{friend.char}</span>
        <div>
          <div className="friend-name" style={{ color: friend.color, fontSize: 22 }}>{friend.name}</div>
          <div className="friend-role">{friend.role}</div>
        </div>
      </div>

      <section className="fp-block hand">
        <h3 className="fp-h" style={{ color: friend.color }}>📝 TA眼里的你</h3>
        {impression ? (
          <div className="lined-paper">{impression}</div>
        ) : (
          <div className="fp-empty">这一页还是空白的。多和{friend.name}聊几句,TA就会开始记笔记。</div>
        )}
        <div className="fp-foot">
          {updatingImp ? "✍ 正在更新印象…" : `距下次更新还差 ${Math.max(0, 10 - counter)} 条互动`}
        </div>
      </section>

      <section className="fp-block hand">
        <h3 className="fp-h" style={{ color: friend.color }}>💬 TA最近对你说的话</h3>
        {quotes.length ? (
          quotes.map((q, i) => (
            <div className="fp-quote" key={i}>
              <div className="fp-quote-text">「{q.text}」</div>
              <div className="fp-quote-ts">—— 写在 {q.noteTs} 那条下面</div>
            </div>
          ))
        ) : (
          <div className="fp-empty">{friend.name}还没说过话,去本子里让TA看看你的碎碎念吧。</div>
        )}
      </section>
    </div>
  );
}

/* ============ 设置 ============ */
function SettingsView({ testState, runTest, doImport, goHome }) {
  return (
    <div className="page">
      <PageHead title="设置" onBack={goHome} />
      <section className="fp-block hand">
        <h3 className="fp-h">📂 数据</h3>
        <p className="settings-note">
          txt 格式:时间戳一行(如 2026年6月28日 23:01),下一行是内容。重复导入会自动去重。
        </p>
        <button className="sticker small" onClick={doImport}>导入文件</button>
      </section>
      <section className="fp-block hand">
        <h3 className="fp-h">🔌 连接</h3>
        <div className="settings-row">
          <button className="sticker small" onClick={runTest} disabled={testState.status === "busy"}>
            {testState.status === "busy" ? "测试中…" : "连接测试"}
          </button>
          {testState.status === "ok" && <span className="test-ok">✓ {testState.msg}</span>}
          {testState.status === "fail" && <span className="test-fail">✗ {testState.msg}</span>}
        </div>
      </section>
    </div>
  );
}

/* ============ 页头 ============ */
function PageHead({ title, onBack, backLabel = "← 回书桌", color }) {
  return (
    <div className="page-head">
      <button className="text-link back" onClick={onBack}>{backLabel}</button>
      <h2 className="page-title" style={color ? { color } : undefined}>{title}</h2>
      <span className="page-head-spacer" />
    </div>
  );
}

/* ============ 样式 ============ */
const css = `
@import url('https://fonts.googleapis.com/css2?family=ZCOOL+KuaiLe&family=LXGW+WenKai+TC:wght@400;700&display=swap');

:root { --ink: #4a3b32; --paper: #fdf6e9; --card: #fffdf6; --sun: #e8b64c; }

.ssn-root {
  min-height: 100vh;
  background: var(--paper);
  background-image:
    radial-gradient(rgba(232,182,76,0.13) 2px, transparent 2px),
    radial-gradient(rgba(240,140,166,0.10) 2px, transparent 2px);
  background-size: 46px 46px, 46px 46px;
  background-position: 0 0, 23px 23px;
  font-family: 'LXGW WenKai TC', 'Kaiti SC', 'STKaiti', 'KaiTi', 'Noto Serif SC', serif;
  color: var(--ink);
  padding: 26px 16px 90px;
  -webkit-font-smoothing: antialiased;
}
.page { max-width: 600px; margin: 0 auto; }

/* --- 手绘边框:三种微妙不同的歪法 --- */
.hand {
  border: 2px solid var(--ink);
  background: var(--card);
  border-radius: 255px 15px 225px 15px / 15px 225px 15px 255px;
  box-shadow: 3px 4px 0 rgba(74,59,50,0.16);
}
.hand.alt-1 { border-radius: 15px 255px 15px 225px / 225px 15px 255px 15px; }
.hand.alt-2 { border-radius: 225px 15px 255px 15px / 15px 255px 15px 225px; }

/* --- 贴纸按钮 --- */
.sticker {
  font-family: 'ZCOOL KuaiLe', 'LXGW WenKai TC', sans-serif;
  font-size: 17px;
  color: var(--ink);
  background: var(--sun);
  border: 2.5px solid var(--ink);
  border-radius: 14px 18px 12px 20px;
  padding: 9px 20px;
  cursor: pointer;
  box-shadow: 3px 3px 0 var(--ink);
  transition: transform .08s ease, box-shadow .08s ease;
}
.sticker:hover:not(:disabled) { transform: translate(-1px,-1px); box-shadow: 4px 4px 0 var(--ink); }
.sticker:active:not(:disabled) { transform: translate(3px,3px); box-shadow: 0 0 0 var(--ink); }
.sticker:disabled { opacity: .55; cursor: default; }
.sticker.small { font-size: 15px; padding: 5px 14px; border-radius: 10px 14px 9px 15px; box-shadow: 2.5px 2.5px 0 var(--ink); }
.sticker:focus-visible { outline: 3px solid #5ba8d9; outline-offset: 2px; }
.sticker-read { background: #a7d8f0; }

/* --- 文字链 --- */
.text-link {
  font-family: inherit;
  font-size: 15px;
  color: #8f7f68;
  background: none; border: none; cursor: pointer;
  text-decoration: underline wavy rgba(232,182,76,0.9);
  text-underline-offset: 4px;
  padding: 2px 4px;
}
.text-link:hover { color: var(--ink); }

/* --- 首页 --- */
.home { text-align: center; padding-top: 30px; }
.home-title-wrap { margin-bottom: 36px; }
.home-title {
  font-family: 'ZCOOL KuaiLe', sans-serif;
  font-size: 52px;
  font-weight: 400;
  margin: 0;
  letter-spacing: 8px;
  color: var(--ink);
  text-shadow: 3px 3px 0 rgba(232,182,76,0.35);
}
.home-sub { font-size: 15px; color: #8f7f68; margin-top: 8px; }
.doodle-line { width: 220px; height: 12px; margin-top: 10px; }

.home-cards { display: flex; gap: 18px; justify-content: center; flex-wrap: wrap; margin-bottom: 30px; }
.big-card {
  font-family: inherit;
  width: 235px;
  padding: 26px 18px 22px;
  border: 2.5px solid var(--ink);
  border-radius: 255px 20px 225px 20px / 20px 225px 20px 255px;
  cursor: pointer;
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  box-shadow: 4px 5px 0 rgba(74,59,50,0.9);
  transition: transform .1s ease, box-shadow .1s ease;
}
.big-card:hover { transform: translate(-2px,-2px) rotate(-0.5deg); box-shadow: 6px 7px 0 rgba(74,59,50,0.9); }
.big-card:active { transform: translate(3px,4px); box-shadow: 0 0 0 rgba(74,59,50,0.9); }
.card-book { background: #ffe3a9; }
.card-friends { background: #cde8fb; border-radius: 20px 255px 20px 225px / 225px 20px 255px 20px; }
.big-card-emoji { font-size: 40px; line-height: 1; }
.big-card-name { font-family: 'ZCOOL KuaiLe', sans-serif; font-size: 24px; letter-spacing: 3px; }
.big-card-meta { font-size: 13.5px; color: #7c6c56; }

.glimpse { text-align: left; padding: 18px 22px; max-width: 520px; margin: 0 auto; }
.glimpse-label { font-family: 'ZCOOL KuaiLe', sans-serif; font-size: 15px; color: #b09a6a; margin-bottom: 10px; letter-spacing: 1px; }
.glimpse-quote { font-size: 17.5px; line-height: 1.95; margin-bottom: 12px; }
.glimpse-from { display: flex; align-items: center; gap: 8px; font-size: 14px; flex-wrap: wrap; }
.glimpse-ts { color: #a2947c; font-size: 12.5px; }
.glimpse-empty { font-size: 14.5px; color: #8f7f68; line-height: 1.9; }
.shuffle-btn {
  font-family: inherit; margin-left: auto;
  background: none; border: none; cursor: pointer;
  color: #b09a6a; font-size: 13.5px;
  text-decoration: underline dotted; text-underline-offset: 3px;
}
.shuffle-btn:hover { color: var(--ink); }

.home-foot { margin-top: 34px; }
.foot-dot { color: #c9b795; margin: 0 6px; }

/* --- 页头 --- */
.page-head { display: flex; align-items: center; margin-bottom: 22px; gap: 10px; }
.page-title {
  font-family: 'ZCOOL KuaiLe', sans-serif;
  font-size: 27px; font-weight: 400; margin: 0 auto;
  letter-spacing: 4px;
}
.text-link.back { flex: none; }
.page-head-spacer { flex: none; width: 76px; }

/* --- 本子(月份册) --- */
.readall-wrap { text-align: center; margin-bottom: 24px; }
.volume-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(160px, 1fr)); gap: 18px; }
.volume {
  font-family: inherit;
  position: relative;
  padding: 30px 14px 18px;
  cursor: pointer;
  display: flex; flex-direction: column; align-items: center; gap: 5px;
  transition: transform .1s ease;
}
.volume:hover { transform: translateY(-3px) rotate(-0.6deg); }
.volume-tape {
  position: absolute; top: -9px; left: 50%;
  width: 74px; height: 20px;
  transform: translateX(-50%) rotate(-3deg);
  background: rgba(232,182,76,0.5);
  border-left: 2px dashed rgba(255,255,255,0.7);
  border-right: 2px dashed rgba(255,255,255,0.7);
}
.volume-name { font-family: 'ZCOOL KuaiLe', sans-serif; font-size: 20px; letter-spacing: 1px; }
.volume-count { font-size: 13.5px; color: #8f7f68; }
.volume-badge {
  font-size: 12px; color: #fff;
  background: #f08ca6; border: 2px solid var(--ink);
  border-radius: 999px; padding: 1px 10px; margin-top: 4px;
}

/* --- 便签 --- */
.note-list { display: flex; flex-direction: column; gap: 30px; }
.note-card { position: relative; padding: 24px 22px 16px; }
.note-tape {
  position: absolute; top: -10px; left: 50%;
  width: 92px; height: 22px;
  transform: translateX(-50%) rotate(-2.5deg);
  border-left: 2px dashed rgba(255,255,255,0.75);
  border-right: 2px dashed rgba(255,255,255,0.75);
}
.note-card.alt-1 .note-tape { transform: translateX(-62%) rotate(2deg); }
.note-card.alt-2 .note-tape { transform: translateX(-40%) rotate(-1.5deg); }
.note-ts { font-size: 13px; color: #a2947c; margin-bottom: 8px; }
.note-content { font-size: 16.5px; line-height: 2.05; white-space: pre-wrap; }
.note-actions { margin-top: 14px; }

.thread { margin-top: 12px; }
.thread-rule { color: rgba(176,154,106,0.55); font-size: 11px; letter-spacing: 2px; overflow: hidden; white-space: nowrap; margin-bottom: 10px; user-select: none; }
.msg { display: flex; gap: 9px; margin-bottom: 12px; align-items: flex-start; }
.msg-body { flex: 1; }
.msg-name { font-size: 14px; margin-right: 8px; font-weight: 700; }
.msg-text { font-size: 15px; line-height: 1.9; color: #55463b; }
.msg.me .msg-text { color: var(--ink); }

.msg-reply-link {
  font-family: inherit; font-size: 12.5px; color: #b09a6a;
  background: none; border: none; cursor: pointer;
  margin-left: 8px; padding: 0 2px;
  text-decoration: underline dotted; text-underline-offset: 3px;
}
.msg-reply-link:hover { color: var(--ink); }

.stamp {
  flex: none; width: 28px; height: 28px;
  border-radius: 50% 46% 52% 48% / 48% 52% 46% 52%;
  border: 2.2px solid;
  display: inline-flex; align-items: center; justify-content: center;
  font-size: 14px; font-weight: 700;
  background: #fff;
  margin-top: 1px;
}
.me-stamp { border-color: #8f7f68; color: #8f7f68; background: #f3ecdd; }

.thread-busy { margin-top: 12px; font-size: 14px; color: #b09a6a; }
.thread-error {
  margin-top: 12px; background: #fdeceb;
  border: 2px dashed #e0796a; border-radius: 12px 16px 12px 18px;
  padding: 10px 12px;
}
.thread-error-msg { font-size: 13.5px; color: #c04f3e; margin-bottom: 8px; line-height: 1.6; word-break: break-all; }

.reply-area { margin-top: 10px; }
.reply-chip {
  display: inline-flex; align-items: center;
  font-size: 13px; color: var(--ink);
  border: 2px dashed; border-radius: 999px;
  padding: 2px 10px; margin-bottom: 7px;
}
.chip-x { font-family: inherit; background: none; border: none; cursor: pointer; color: #8f7f68; font-size: 15px; padding: 0 2px; line-height: 1; }
.chip-x:hover { color: var(--ink); }
.reply-row { display: flex; gap: 8px; }
.reply-input {
  flex: 1; font-family: inherit; font-size: 15px;
  padding: 8px 14px;
  background: #fff;
  border: 2px solid rgba(74,59,50,0.55);
  border-radius: 14px 10px 16px 10px;
  color: var(--ink);
}
.reply-input::placeholder { color: #c2b295; }
.reply-input:focus { outline: none; border-color: #5ba8d9; }

.regen-row { text-align: right; margin-top: 8px; }
.regen-link {
  font-family: inherit; font-size: 12px; color: #c2b295;
  background: none; border: none; cursor: pointer;
  text-decoration: underline dotted; text-underline-offset: 3px;
  padding: 0 2px;
}
.regen-link:hover { color: #8f7f68; }
.regen-confirm { font-size: 12.5px; color: #8f7f68; line-height: 2; }
.regen-yes, .regen-no {
  font-family: inherit; font-size: 12.5px; cursor: pointer;
  border: 1.5px solid var(--ink); border-radius: 999px;
  padding: 1px 12px; margin-left: 8px; background: #fff;
}
.regen-yes { background: #f8d0da; }
.regen-yes:hover, .regen-no:hover { transform: translateY(-1px); }

/* --- 朋友们 --- */
.friends-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 18px; }
.friend-card {
  font-family: inherit;
  padding: 22px 14px 18px;
  cursor: pointer;
  display: flex; flex-direction: column; align-items: center; gap: 6px;
  text-align: center;
  transition: transform .1s ease;
}
.friend-card:hover { transform: translateY(-3px) rotate(0.6deg); }
.friend-stamp {
  flex: none; width: 52px; height: 52px;
  border-radius: 50% 46% 52% 48% / 48% 52% 46% 52%;
  border: 3px solid;
  display: inline-flex; align-items: center; justify-content: center;
  font-size: 26px; font-weight: 700; background: #fff;
}
.friend-name { font-family: 'ZCOOL KuaiLe', sans-serif; font-size: 20px; letter-spacing: 2px; }
.friend-role { font-size: 12.5px; color: #7c6c56; line-height: 1.6; }
.friend-open { font-size: 12.5px; margin-top: 6px; }

/* --- 朋友个人页 --- */
.fp-head { display: flex; align-items: center; gap: 16px; padding: 18px 22px; margin-bottom: 22px; }
.fp-block { padding: 18px 22px; margin-bottom: 22px; }
.fp-h { font-family: 'ZCOOL KuaiLe', sans-serif; font-size: 19px; font-weight: 400; margin: 0 0 12px; letter-spacing: 2px; }
.lined-paper {
  font-size: 15.5px; line-height: 34px;
  background: repeating-linear-gradient(transparent, transparent 33px, rgba(176,154,106,0.35) 33px, rgba(176,154,106,0.35) 34px);
  white-space: pre-wrap;
  padding-bottom: 4px;
}
.fp-empty { font-size: 14.5px; color: #8f7f68; line-height: 1.9; }
.fp-foot { font-size: 12.5px; color: #b09a6a; margin-top: 12px; text-align: right; }
.fp-quote { border-bottom: 2px dotted rgba(176,154,106,0.4); padding: 10px 0; }
.fp-quote:last-child { border-bottom: none; }
.fp-quote-text { font-size: 15px; line-height: 1.9; }
.fp-quote-ts { font-size: 12.5px; color: #a2947c; margin-top: 4px; }

/* --- 设置 / 空态 / 其他 --- */
.settings-note { font-size: 14px; color: #7c6c56; line-height: 1.9; margin: 0 0 14px; }
.settings-row { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; }
.test-ok { font-size: 14px; color: #5c8a3f; }
.test-fail { font-size: 14px; color: #c04f3e; word-break: break-all; }

.empty-box { text-align: center; padding: 40px 24px; color: #8f7f68; }
.empty-emoji { font-size: 36px; margin-bottom: 8px; }
.empty-hint { font-size: 13.5px; line-height: 1.9; margin-bottom: 18px; }

.ssn-loading { text-align: center; margin-top: 120px; color: #8f7f68; font-size: 16px; }

.ssn-toast {
  position: fixed; left: 50%; bottom: 32px; transform: translateX(-50%);
  background: var(--ink); color: #fdf3dd;
  font-family: inherit; font-size: 14.5px;
  padding: 10px 22px;
  border-radius: 16px 20px 14px 22px;
  border: 2px solid #fdf3dd;
  box-shadow: 3px 3px 0 rgba(74,59,50,0.4);
  animation: ssn-pop .22s ease;
  max-width: 88vw;
}
@keyframes ssn-pop { from { opacity: 0; transform: translate(-50%, 10px) scale(.96); } to { opacity: 1; transform: translate(-50%, 0) scale(1); } }

@media (prefers-reduced-motion: reduce) {
  .ssn-toast { animation: none; }
  .sticker, .big-card, .volume, .friend-card { transition: none; }
}
@media (max-width: 480px) {
  .home-title { font-size: 42px; }
  .big-card { width: 100%; }
  .note-card { padding: 22px 15px 14px; }
  .page-head-spacer { width: 0; }
}
`;
