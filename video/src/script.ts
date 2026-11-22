// Voiceover script. Every claim is taken from ../../src/data/content.ts
// (resume-backed or owner-confirmed). Edit here, then re-run
// `npm run voiceover` to regenerate audio and caption timings.

export type CaptionLine = { en: string; zh: string };

export type SceneScript = {
  id: string;
  lines: CaptionLine[];
};

export const VOICE = {
  // ElevenLabs premade voice "Liam" (young, American, confident).
  voiceId: "TX3LPaxmHKxFdv7VOQHJ",
  modelId: "eleven_multilingual_v2",
  settings: {
    stability: 0.5,
    similarity_boost: 0.75,
    style: 0.25,
    use_speaker_boost: true,
    speed: 1.0,
  },
};

export const SCENES: SceneScript[] = [
  {
    id: "intro",
    lines: [
      { en: "Hi, I'm Ng Kai Zheng.", zh: "你好，我是 Ng Kai Zheng。" },
      {
        en: "I'm a full-stack software engineer working with .NET, React and Azure.",
        zh: "我是一名全栈软件工程师，专注 .NET、React 和 Azure。",
      },
    ],
  },
  {
    id: "agents",
    lines: [
      {
        en: "I engineered a multi-agent AI pipeline: analyst, planner, implementer, reviewer.",
        zh: "我设计了一套多智能体 AI 流水线：分析、规划、实现、审查。",
      },
      {
        en: "Each agent gets only the context it needs, and it boosted team productivity by sixty percent.",
        zh: "每个智能体只拿到它需要的上下文，团队生产力提升了 60%。",
      },
    ],
  },
  {
    id: "delivery",
    lines: [
      {
        en: "With spec-driven, AI-assisted development, I deliver legacy revamp modules in one week,",
        zh: "借助规格驱动、AI 辅助的开发方式，我在一周内完成旧系统改造模块，",
      },
      { en: "half the projected two.", zh: "只用了预估两周的一半。" },
    ],
  },
  {
    id: "scale",
    lines: [
      {
        en: "On a four-person team, I helped ship HRMS modules serving over seven thousand users across the Maybank group,",
        zh: "在四人团队中，我参与交付了服务马银集团 7,000 多名用户的 HRMS 模块，",
      },
      {
        en: "and architected a dynamic workflow engine with a full audit trail.",
        zh: "并设计了一个具备完整审计追踪的动态审批流程引擎。",
      },
    ],
  },
  {
    id: "outro",
    lines: [
      {
        en: "I'm a Malaysian citizen, ready to relocate to Singapore.",
        zh: "我是马来西亚公民，随时可以搬到新加坡工作。",
      },
      {
        en: "Let's build something great together.",
        zh: "期待与你一起打造出色的产品。",
      },
    ],
  },
];
