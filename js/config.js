const CONFIG = {
    version: '2.0',  // 版本号，更新知识库时需递增此值
    subjects: ['语文', '数学', '英语', '物理', '化学', '生物', '政治', '历史', '地理'],
    classHourOptions: [1, 1.5, 2],
    defaults: {
        subject: null,
        classHours: null,
        masteryLevel: null
    },
    storageKeys: {
        history: 'class_feedback_history',
        customKnowledge: 'custom_knowledge_base',
        customKnowledgeTopics: 'custom_knowledge_topics',
        customInteractions: 'custom_interactions',
        customHomeworks: 'custom_homeworks',
        version: 'app_version'
    }
};

const MASTERY_CONFIG = {
    levels: [
        { value: 90, label: '90%', desc: '非常扎实', color: '#10b981', bg: '#d1fae5' },
        { value: 80, label: '80%', desc: '良好', color: '#3b82f6', bg: '#dbeafe' },
        { value: 70, label: '70%', desc: '需加强细节', color: '#f59e0b', bg: '#fef3c7' },
        { value: 50, label: '50%', desc: '需多练习', color: '#f97316', bg: '#fed7aa' },
        { value: 30, label: '30%', desc: '需复习', color: '#ef4444', bg: '#fee2e2' }
    ],
    marks: {
        0: '0%',
        20: '20%',
        40: '40%',
        60: '60%',
        80: '80%',
        100: '100%'
    }
};

const PERFORMANCE_OPTIONS = [
    "上课状态积极，",
    "注意力非常集中，",
    "对新知识接受度高，",
    "思维敏捷，反应迅速，",
    "回答问题准确率高，",
    "能够主动表达想法，",
    "遇到困难能尝试独立解决，",
    "愿意与老师互动交流，",
    "能够举一反三，",
    "上课积极性有待提高，",
    "注意力有时候会分散，",
    "对新知识的接受和运用不够熟练，",
    "逻辑能力需要继续加强，",
    "回答问题太过急切，",
    "回答问题不够自信，",
    "计算不够细心，",
    "遇到难题容易退缩，",
    "比较拘束，和老师互动少，"
];

const HOMEWORK_LIST = [
//    "复习今日【课堂笔记】",
//    "整理并完善【学员笔记】",
    "完成课后配套练习",
    "整理并订正错题",
    "预习下节课内容",
    "背诵今日所学重点",
    "整理构建思维导图"
];
