import { Poem, Author, NewsItem, Collection } from './types';

// In a real scenario, these would be fetched from .json files in the public folder
// to allow easy GitHub editing.

export const POEMS: Poem[] = [
  {
    id: "p1",
    title: "春江花月夜",
    author: "张若虚",
    dynasty: "唐",
    category: "七言律诗",
    tags: ["山水", "乐府", "长篇"],
    date: "2023-10-24",
    views: 1203,
    likes: 450,
    content: [
      "春江潮水连海平，海上明月共潮生。",
      "滟滟随波千万里，何处春江无月明！",
      "江流宛转绕芳甸，月照花林皆似霰。",
      "空里流霜不觉飞，汀上白沙看不见。",
      "江天一色无纤尘，皎皎空中孤月轮。",
      "江畔何人初见月？江月何年初照人？"
    ],
    description: "春江潮水连海平，海上明月共潮生。滟滟随波千万里，何处春江无月明！江流宛转绕芳甸...",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2mjOVYJPDzB7CcmOsaAwHiH5fQcpnBt9WJrk6pMeP-3zkZTUOW9Xp_E3xmFqWcXTYjukX98WJx5gbvMZEBMJ17GnC8LwSLDMzRztcDWp5rGhJXtLEUJ4PVl8Ju7IXfXjDJBDUKBbfUA2bNy_KRaXLWZGOfFVrK-xiZEzMqHn3rg3hCYV66h74DcYCI50SlT-p3vqbh7g41a4uv9ZYCZ5etJ9CCUfSyH2djTpJ6A-2OvaBghHgZ9R-nk00L5spDWsmaYVDLfa68Ns"
  },
  {
    id: "p2",
    title: "静夜思",
    author: "李白",
    dynasty: "唐",
    category: "五言绝句",
    tags: ["思乡", "月亮"],
    date: "2023-10-23",
    views: 9820,
    likes: 1200,
    content: [
      "床前明月光，疑是地上霜。",
      "举头望明月，低头思故乡。"
    ],
    description: "床前明月光，疑是地上霜。举头望明月，低头思故乡。",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDaH_tDZcsdSs5MgHcEaF3I_PmtuCsaEyuhm-nY2CG_SbmH9t9zwoGgxCamRPqBbZwdxMBUqaW-sX5geLPGTqm2kLWGMFgBSg4Y0Xyl8GjofER3cW_w9u7P8_u6tSOKHm0FpBdGLmp4GUHDlZFdemnXjHhSicqXLBdwlN_NStt-QGFcVDk8HtpLYRVbaZfgtHjzbEHCITdhYJIJzhsmdAZBpDoRJ2dJtW5APhfuFIw_3_q-voRSA_KwNdLFOvFWASADEsnlevllrgg"
  },
  {
    id: "p3",
    title: "望庐山瀑布",
    author: "李白",
    dynasty: "唐",
    category: "七言绝句",
    tags: ["山水", "写景"],
    date: "2023-10-22",
    views: 560,
    likes: 230,
    content: [
      "日照香炉生紫烟，遥看瀑布挂前川。",
      "飞流直下三千尺，疑是银河落九天。"
    ],
    description: "日照香炉生紫烟，遥看瀑布挂前川。飞流直下三千尺，疑是银河落九天。",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuBtv-HUV8Pp9BIsh3-CT7XniYUfbPboD6BwRBRBkwO3NNO4_dixnWPeh7eJt2WcqcxlZjJd7H55mBuEhrnsY-t4wphr7NGXN5rhwJ9V0Dhor8nq_oQRP0ctshwpY0rT8yC_JmP0xtaeJV9JTnVjepM3hlVLMKtXLjOlZ7vDcZKar5XWuB1Xd1doteXki30zaiDGiamreTQKvfmdoQIWKr2kXwYozqK_DERD6XvqYxXYXnfngz3B-Ymw90Pgij8m4VbnjR4o4R8qNxg"
  },
  {
    id: "p4",
    title: "晚秋集",
    author: "李明",
    dynasty: "现代",
    category: "七律",
    tags: ["山水", "怀古"],
    date: "2023-10-24",
    views: 856,
    likes: 122,
    content: [
      "万里悲秋常作客，百年多病独登台。",
      "艰难苦恨繁霜鬓，潦倒新停浊酒杯。",
      "无边落木萧萧下，不尽长江滚滚来。",
      "盘飧市远无兼味，樽酒家贫只旧醅。"
    ],
    description: "此集收录了作者于癸卯年晚秋时节游历川陕山水所作之诗词。旨在通过对秋景的描绘，寄托对时光流转的感悟与对古人的追思。",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDcExJ4A5VDfR3Te4TLafV85Ew8vvyOQEjHQsktXdlEdcgY1JG87NmzpRIppOJSUSX3aDBbqsSmqL216TZKS0z3nYXG4nzhOUA5ZkCh1o00YauSAjmn4hJy3O7Hm6SO1vcLqehziFS2d3a3ntiAS9veJkAscVcMlpWOAwNKYVQQwIyXTWRiU9k843yV1hiE8qsj2Ngv9b6CqLiaUgP6O6b7_17kWZRM-JJL1lGCv6_2hR9bAUFegR6E1p9uslaWr3LGiywu8x0Ecqw",
    annotations: {
      "作客": "谓寄居他乡。",
      "繁霜鬓": "形容头发白得像厚厚的霜一样。",
      "潦倒": "衰颓，失意。这里指衰老多病，志不得伸。"
    }
  },
  {
      id: "p5",
      title: "长亭短亭",
      author: "匿名",
      dynasty: "未知",
      category: "离别",
      tags: ["离别", "古风"],
      date: "2023-09-15",
      views: 411,
      likes: 89,
      content: ["长亭外，古道边，芳草碧连天。"],
      description: "长亭外，古道边，芳草碧连天。晚风拂柳笛声残，夕阳山外山。",
      coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDDGvLkcn4wzzO1LJXi1_stDwAW0MNWb1sxO5W_L_f2hgzfbEKaL6L214dpa3djrpm5g-07tfWMNvcehJf6e-9r3u5qUM_0hGNbbcWYqUkibsbapcAn8J5n9HYNlp7WJxIPA0adDreu7gXlpf_mOl_oEBPfroOnSAU23OQX9QiRQhYUSqmdS_RbsTKJd1DjWkV6T4X8Cg6mMh4p_9Dq_NTqr7hx4RswSX555U_EbHEdRnTS-MzhzYXGgcnXYSULz4Uukl8DGY1pxL8"
  }
];

export const AUTHORS: Author[] = [
  {
    id: "a1",
    name: "李白",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuAbQxmaRftFhwYxZrGTmzIwi1YkEBV8b2kgWa_8LgVXqW2t0pfJ7CIHATlgcnyE5MAKvbHBilKfVuMA15oI-as47QCzg7FBNC-wSpZGrEo-yNHeYYpQ2H6p26YuEoDG6YCY8zXul6UGxyvJ0gC2krLjf_s9IHvk7fktwv6ugnz3eYcIO0HFUEsCiX6MG1dF7g4czBqiosRJZqMxba4DjtR24UAsIJP216QChHwS-3Q8cBYonWZn8Ouz1B-S3THaWdBuqKUwFtvGt1c",
    bio: "唐代伟大的浪漫主义诗人，被后人誉为“诗仙”。其诗豪迈奔放，清新飘逸，想象丰富，意境奇妙，语言轻快。",
    tags: ["盛唐", "浪漫主义"],
    representativeWorks: ["静夜思", "将进酒"],
    dynasty: "唐"
  },
  {
    id: "a2",
    name: "杜甫",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuCY_3EJ0puJTbT2KX4yKLdEZsiNajmi5LWiiFpfNZ-o2FCBx6yU9q9YIn5IDueHT0yhtZdkvr9ygR6frQ3XwT5ACjeZRSa34aVnqkL0zUCfmJeDCnQwgT9np0C4klVYde8NWXsYm5yuvSBHj9yjs-cSPprTb2kT88jRz76ZGM8CQkMBHqtEjbxnWIZboMVi4u6NgX2lxO3h21ItpFwGv0LtRayEZht8tAni7kqqA4-bWqyj7a-L0RPjeSlZVaMlAxaBTR8MI5jEU-k",
    bio: "唐代伟大的现实主义诗人，与李白合称“李杜”。为了与另两位诗人李商隐与杜牧即“小李杜”区别，杜甫与李白又合称“大李杜”。",
    tags: ["现实主义", "诗圣"],
    representativeWorks: ["春望", "登高"],
    dynasty: "唐"
  },
  {
    id: "a3",
    name: "李清照",
    avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuB9IwmUZIiCOFYodrsW4e2ovs5TCyccwRCtrDUD4tao-6q3qlOSBOmUDhBOTCleZ4CLHOKnnrt3NeNDSPnHBxk8eldmVsV2eYjeekn8DOtiIt6O1GJYCgWWd8xDZg466shUXgDRBvO5RT4a43O0OCO9ZGUCEEMprHcMQRxGXkWVFdrkPWoJLmdgEJrOSGK8aJKYXgJO9r1rEqCte82BBG0pxqEHQSPnjxW3HZnHyfktc6xQF_P9zgneVAuY6WbBwLTdQmP_bRMsNzk",
    bio: "宋代女词人，婉约派代表，有“千古第一才女”之称。早期生活优裕，与夫赵明诚共同致力于书画金石的搜集整理。",
    tags: ["婉约派", "词人"],
    representativeWorks: ["声声慢", "一剪梅"],
    dynasty: "宋"
  },
  {
      id: "a4",
      name: "苏轼",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8jpmWRXxh7IOKjxm_Skqw7Pd2DizutOmtASl3vmOcGxVTfIlM8kZ3bgJttOPb1KEbDThrkIvSX5Frw_D5q_aW7qzPF6UVbjCKnJ02NgrMXVE4Hhagky5xtzBZ1UkboYU19IGV_sm2GN2tvfROOJ_CsajdiusEFUGqV3htFgZslkdXQiMRB-1gR54tp-6ynqo5LPDJj5d-CHObJhEsj5D650S0EKOmdIuIbBq-JzGIloR2Sd2PsPW_6jB8mo15sFVPwtHAyrduCzc",
      bio: "北宋文学家、书法家、画家，豪放派词人代表。其诗，词，赋，散文，均成就极高，且善书法和绘画。",
      tags: ["豪放派", "唐宋八大家"],
      representativeWorks: ["赤壁怀古", "水调歌头"],
      dynasty: "宋"
  },
   {
      id: "a5",
      name: "张若虚",
      avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuD2mjOVYJPDzB7CcmOsaAwHiH5fQcpnBt9WJrk6pMeP-3zkZTUOW9Xp_E3xmFqWcXTYjukX98WJx5gbvMZEBMJ17GnC8LwSLDMzRztcDWp5rGhJXtLEUJ4PVl8Ju7IXfXjDJBDUKBbfUA2bNy_KRaXLWZGOfFVrK-xiZEzMqHn3rg3hCYV66h74DcYCI50SlT-p3vqbh7g41a4uv9ZYCZ5etJ9CCUfSyH2djTpJ6A-2OvaBghHgZ9R-nk00L5spDWsmaYVDLfa68Ns",
      bio: "唐代诗人。扬州（今属江苏）人。曾任兖州兵曹。生卒年、字号均不详。事迹略见于《旧唐书·贺知章传》。",
      tags: ["唐代", "孤篇盖全唐"],
      representativeWorks: ["春江花月夜"],
      dynasty: "唐"
  }
];

export const NEWS: NewsItem[] = [
  {
    id: "n1",
    title: "2024年春季征稿正式启动",
    category: "公告",
    summary: "诚邀各位诗友以“生机”为主题进行创作，体裁不限，截稿日期为2024年4月30日...",
    date: "2024-03-01"
  },
  {
    id: "n2",
    title: "关于网站维护升级的通知",
    category: "维护",
    summary: "为了提供更好的阅读体验，我们将于本周五晚进行服务器维护，预计耗时2小时。",
    date: "2024-02-28"
  },
  {
    id: "n3",
    title: "“中秋雅集”线下活动回顾",
    category: "活动",
    summary: "上周末我们在西湖畔举办了中秋诗会，感谢各位的参与，现场气氛热烈...",
    date: "2023-09-30"
  }
];

export const COLLECTIONS: Collection[] = [
  {
    id: "c1",
    title: "掬月 · 2023春",
    subtitle: "收录 124 首作品",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDrIeAReh6cs1ciE6wzzKoVU-TauBDId3FlYHxQCi1zkdbBwk7mf1sNvMHD6El7G0uBoKtbZ0ChI6-Xg62of24WdRV6CUEe1avUUKxe8wmj5_Yjer2kuUDtedJOkRNvd6PBqOM9oyZXmXPrrVkW8x5GMyOFsooHOb6xRFD_k3tnLw2dYzL0flPSuGbviTa7BBOT6pHFXUMwgIAJ119wnweo-h7cCvW-sS5g2LnxdFpZyELLp0PZMCB9JmxvnRBB7r5TgOhs5UyVnmA",
    count: 124,
    type: "Season"
  },
  {
    id: "c2",
    title: "山水行旅",
    subtitle: "自然主题特辑",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAHhlydnFYsRECTGTyn0qa9gFkar2ba-hP_ELLzc5TjlaV50PGcKYSs9Cm0iKS_CPL8PirtADOR7XdFG59EwxHOj6jqw5tc_UF8K14pBrJ7B9gZ8LB4JUfulaLaOXkYgyt8BMtSMSGjg73DNQy201xCZg4CXQ3hhIhO_nktkVsXqKV1a2zQdBe8Ji_vWF2AUPAGjbP1wnsx7SPmljzPV0pwZlUKemBWKJvQU8ydCe2iMmOfAVbb3oDXVrN_eAtJeEucRowLVZGZW9I",
    count: 45,
    type: "Nature"
  },
  {
    id: "c3",
    title: "墨香雅韵",
    subtitle: "书法题诗选",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuAwMvncBZPaO2Oi7VDI_CWkleVWio9dGE135jzAWK5P62b1m5lpCtDLEOBcvmUn3BuOBbmVYZYjqFv4SIvNfoFTJUeOIl9f9icBjHbXr6-0MtayqKOjm8Db0GqnCyT7pWRnxnkJHf2lSM3Y6h6LRxdqtXv-4zp_oQoLdVImoTRiG8Ux9kZW0q6rq3J0plk_ZV8IZjLcpeJZlbu6HZ3GIhbNPmPsG4IJfKCJZCG8Tp9tEdMeRbY-m_QtKLDLJRGo9muckraXs6WQwuU",
    count: 28,
    type: "Calligraphy"
  },
  {
    id: "c4",
    title: "现代短诗",
    subtitle: "新诗实验场",
    coverImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuDbCnMzC2yHXeMpBumf5kKcznxD_nPpOBtelslcoprsQ938j3vLUVHNByrTQnW0z5YAGCdMPoqz8Yvk9esd-wGaKYURyoZMCCM5GzPe-2-tUkwl13NcNnUu0TkUnyKLOoi_zwxo_3oezyHr6VT3NDo3ZGCc-sPzDrKvBS-dG9d7v2pVRGLH2PhYXP3bzHYe1nuHLWMRD4syqsu8qy4-3c8mB8SQ0xQsR7AWxiVKXSMFOMEqRQg7_Z9pX_efYdck6zcY_ZwHs0Xq-9M",
    count: 67,
    type: "Modern"
  }
];