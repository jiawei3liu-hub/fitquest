const goalInfo = {
  fatLoss: {
    name: "减脂",
    message: "当前目标：减脂。计划会更偏向有氧和步行。",
  },
  muscle: {
    name: "增肌",
    message: "当前目标：增肌。计划会更偏向力量训练。",
  },
  stamina: {
    name: "提升体能",
    message: "当前目标：提升体能。计划会兼顾耐力和敏捷。",
  },
  stress: {
    name: "缓解压力",
    message: "当前目标：缓解压力。计划会更轻柔，强调恢复和放松。",
  },
  habit: {
    name: "养成运动习惯",
    message: "当前目标：养成运动习惯。计划会更低门槛，帮助持续行动。",
  },
};

const taskPlans = {
  fatLoss: [
    {
      id: "fat-run",
      title: "操场燃脂慢跑 20 分钟",
      detail: "减脂任务：用稳定有氧提高消耗，完成后点亮操场。",
      xp: 35,
      coins: 14,
      place: "操场",
      growth: {
        stamina: 28,
        persistence: 10,
      },
    },
    {
      id: "fat-walk",
      title: "校园湖快走 25 分钟",
      detail: "低冲击有氧：适合不想跑步但想动起来的日子。",
      xp: 28,
      coins: 11,
      place: "校园湖",
      growth: {
        stamina: 18,
        agility: 8,
        persistence: 10,
      },
    },
    {
      id: "fat-hiit",
      title: "宿舍燃脂循环 8 分钟",
      detail: "完成开合跳、深蹲和高抬腿，每项 2 轮。",
      xp: 34,
      coins: 14,
      place: "宿舍区",
      growth: {
        agility: 22,
        persistence: 12,
      },
    },
  ],
  muscle: [
    {
      id: "muscle-strength",
      title: "体育馆力量训练",
      detail: "增肌任务：完成 3 组深蹲或俯卧撑。",
      xp: 40,
      coins: 16,
      place: "体育馆",
      growth: {
        strength: 30,
        persistence: 12,
      },
    },
    {
      id: "muscle-core",
      title: "宿舍核心训练 10 分钟",
      detail: "完成平板支撑、卷腹和臀桥，提升基础力量。",
      xp: 32,
      coins: 13,
      place: "宿舍区",
      growth: {
        strength: 22,
        persistence: 10,
      },
    },
    {
      id: "muscle-recovery",
      title: "训练后拉伸 10 分钟",
      detail: "恢复任务：帮助肌肉放松，降低第二天酸痛。",
      xp: 22,
      coins: 9,
      place: "体育馆",
      growth: {
        agility: 14,
        persistence: 8,
      },
    },
  ],
  stamina: [
    {
      id: "stamina-run",
      title: "操场耐力跑 18 分钟",
      detail: "体能任务：用稍长时间的有氧提升耐力。",
      xp: 36,
      coins: 15,
      place: "操场",
      growth: {
        stamina: 30,
        persistence: 10,
      },
    },
    {
      id: "stamina-jump",
      title: "跳绳挑战 300 次",
      detail: "敏捷任务：分组完成也可以，重点是保持节奏。",
      xp: 34,
      coins: 14,
      place: "宿舍区",
      growth: {
        agility: 26,
        stamina: 10,
      },
    },
    {
      id: "stamina-circuit",
      title: "体育馆体能循环",
      detail: "完成深蹲、弓步和高抬腿各 2 组。",
      xp: 38,
      coins: 16,
      place: "体育馆",
      growth: {
        strength: 16,
        agility: 16,
        persistence: 10,
      },
    },
  ],
  stress: [
    {
      id: "stress-walk",
      title: "校园湖放松散步 20 分钟",
      detail: "减压任务：慢一点也没关系，重点是离开座位。",
      xp: 24,
      coins: 10,
      place: "校园湖",
      growth: {
        stamina: 12,
        persistence: 10,
      },
    },
    {
      id: "stress-stretch",
      title: "宿舍拉伸 12 分钟",
      detail: "恢复任务：放松肩颈、腰背和腿部。",
      xp: 22,
      coins: 9,
      place: "宿舍区",
      growth: {
        agility: 18,
        persistence: 9,
      },
    },
    {
      id: "stress-breath",
      title: "操场呼吸慢走",
      detail: "一边慢走一边做深呼吸，帮大脑降噪。",
      xp: 20,
      coins: 8,
      place: "操场",
      growth: {
        stamina: 10,
        persistence: 12,
      },
    },
  ],
  habit: [
    {
      id: "habit-walk",
      title: "饭后步行 10 分钟",
      detail: "习惯任务：非常轻量，先完成比强度更重要。",
      xp: 18,
      coins: 8,
      place: "校园湖",
      growth: {
        stamina: 8,
        persistence: 16,
      },
    },
    {
      id: "habit-stretch",
      title: "起床拉伸 5 分钟",
      detail: "低门槛任务：让运动变成每天都能开始的小动作。",
      xp: 16,
      coins: 7,
      place: "宿舍区",
      growth: {
        agility: 10,
        persistence: 14,
      },
    },
    {
      id: "habit-run",
      title: "操场轻松慢跑 8 分钟",
      detail: "不用追求速度，只要完成一次主动运动。",
      xp: 20,
      coins: 9,
      place: "操场",
      growth: {
        stamina: 12,
        persistence: 15,
      },
    },
  ],
};

const weeklyPlans = {
  fatLoss: [
    { day: "周一", title: "操场慢跑 15 分钟", detail: "用轻中强度有氧开启一周。", type: "有氧" },
    { day: "周二", title: "宿舍拉伸 10 分钟", detail: "缓解跑步后的肌肉紧张。", type: "恢复" },
    { day: "周三", title: "燃脂循环训练", detail: "开合跳、深蹲、高抬腿各 2 组。", type: "燃脂" },
    { day: "周四", title: "休息恢复", detail: "轻松步行，保持活动但不过度消耗。", type: "恢复" },
    { day: "周五", title: "校园湖快走 25 分钟", detail: "低冲击有氧，适合课后完成。", type: "有氧" },
    { day: "周六", title: "小队挑战", detail: "和好友累计完成 60 分钟运动。", type: "社交" },
    { day: "周日", title: "总结奖励", detail: "领取金币，查看本周点亮地点。", type: "奖励" },
  ],
  muscle: [
    { day: "周一", title: "上肢力量训练", detail: "俯卧撑、肩推或弹力带训练。", type: "力量" },
    { day: "周二", title: "训练后拉伸 10 分钟", detail: "重点放松胸肩和手臂。", type: "恢复" },
    { day: "周三", title: "下肢力量训练", detail: "深蹲、弓步、臀桥各 3 组。", type: "力量" },
    { day: "周四", title: "休息恢复", detail: "给肌肉生长留出恢复时间。", type: "恢复" },
    { day: "周五", title: "核心训练 10 分钟", detail: "平板支撑、卷腹和侧桥。", type: "核心" },
    { day: "周六", title: "小队挑战", detail: "组队完成一次体育馆训练。", type: "社交" },
    { day: "周日", title: "总结奖励", detail: "记录力量值变化并领取徽章进度。", type: "奖励" },
  ],
  stamina: [
    { day: "周一", title: "耐力跑 15 分钟", detail: "保持稳定呼吸，不追求速度。", type: "耐力" },
    { day: "周二", title: "跳绳 300 次", detail: "分组完成，训练节奏和敏捷。", type: "敏捷" },
    { day: "周三", title: "力量循环训练", detail: "用基础力量支持体能提升。", type: "力量" },
    { day: "周四", title: "休息恢复", detail: "散步和拉伸，避免过度疲劳。", type: "恢复" },
    { day: "周五", title: "校园湖间歇快走", detail: "快走 3 分钟，慢走 2 分钟，循环 4 次。", type: "体能" },
    { day: "周六", title: "小队挑战", detail: "小队累计跑走 8 公里。", type: "社交" },
    { day: "周日", title: "总结奖励", detail: "查看体力值、敏捷值和连续打卡。", type: "奖励" },
  ],
  stress: [
    { day: "周一", title: "校园湖散步 20 分钟", detail: "离开屏幕，给大脑一点空隙。", type: "放松" },
    { day: "周二", title: "宿舍拉伸 12 分钟", detail: "放松肩颈、腰背和腿部。", type: "恢复" },
    { day: "周三", title: "操场呼吸慢走", detail: "慢走配合深呼吸，降低压力感。", type: "减压" },
    { day: "周四", title: "休息恢复", detail: "允许自己休息，保持轻量活动。", type: "恢复" },
    { day: "周五", title: "轻松瑜伽 10 分钟", detail: "用低强度运动结束学习周。", type: "放松" },
    { day: "周六", title: "小队散步局", detail: "和朋友边走边聊，不卷强度。", type: "社交" },
    { day: "周日", title: "总结奖励", detail: "记录运动后的心情变化。", type: "奖励" },
  ],
  habit: [
    { day: "周一", title: "饭后步行 10 分钟", detail: "用最小动作开启习惯。", type: "习惯" },
    { day: "周二", title: "起床拉伸 5 分钟", detail: "低门槛，重点是完成。", type: "习惯" },
    { day: "周三", title: "操场轻松慢跑 8 分钟", detail: "不追求速度，只要开始。", type: "有氧" },
    { day: "周四", title: "休息恢复", detail: "休息也是计划的一部分。", type: "恢复" },
    { day: "周五", title: "校园湖散步 15 分钟", detail: "把运动嵌进日常路线。", type: "习惯" },
    { day: "周六", title: "小队挑战", detail: "找一个朋友一起完成任意运动。", type: "社交" },
    { day: "周日", title: "总结奖励", detail: "领取坚持奖励，准备下周计划。", type: "奖励" },
  ],
};

const placeDetails = {
  操场: {
    task: "慢跑 15 分钟",
    condition: "完成任意跑步或耐力任务",
    reward: "体力值 +20，金币 +10",
    badge: "晨跑先锋",
  },
  体育馆: {
    task: "力量训练 30 分钟",
    condition: "完成任意力量训练任务",
    reward: "力量值 +25，金币 +15",
    badge: "力量馆主",
  },
  宿舍区: {
    task: "拉伸或核心训练 10 分钟",
    condition: "完成任意宿舍运动任务",
    reward: "坚持值 +15，敏捷值 +10",
    badge: "自律起点",
  },
  校园湖: {
    task: "散步或快走 20 分钟",
    condition: "完成任意散步、快走或放松任务",
    reward: "体力值 +12，金币 +8",
    badge: "轻松行者",
  },
};

const initialPlaceProgress = {
  操场: 0,
  体育馆: 0,
  宿舍区: 0,
  校园湖: 0,
};

function clonePlanForGoal(goalKey) {
  return weeklyPlans[goalKey].map((item) => ({ ...item }));
}

const state = {
  xp: 0,
  coins: 0,
  teamScore: 180,
  selectedGoal: "fatLoss",
  weeklyPlan: clonePlanForGoal("fatLoss"),
  completedPlanKeys: [],
  todayPlanCompleted: false,
  completedDateKey: "",
  streak: 0,
  completedTasks: [],
  litPlaces: [],
  placeProgress: { ...initialPlaceProgress },
  growth: {
    stamina: 0,
    strength: 0,
    agility: 0,
    persistence: 0,
  },
  inventory: [],
};

const taskList = document.querySelector("#task-list");
const xpElement = document.querySelector("#xp");
const coinsElement = document.querySelector("#coins");
const teamScoreElement = document.querySelector("#team-score");
const streakElement = document.querySelector("#streak");
const levelElement = document.querySelector("#level");
const titleElement = document.querySelector("#player-title");
const placesLitElement = document.querySelector("#places-lit");
const mapMessage = document.querySelector("#map-message");
const youStatus = document.querySelector("#you-status");
const cheerMessage = document.querySelector("#cheer-message");
const badgeList = document.querySelector("#badge-list");
const growthMessage = document.querySelector("#growth-message");
const characterForm = document.querySelector("#character-form");
const shopCoins = document.querySelector("#shop-coins");
const shopMessage = document.querySelector("#shop-message");
const inventoryList = document.querySelector("#inventory-list");
const inventoryEmpty = document.querySelector("#inventory-empty");
const teamGoalBar = document.querySelector("#team-goal-bar");
const teamGoalText = document.querySelector("#team-goal-text");
const remindMessage = document.querySelector("#remind-message");
const chatInput = document.querySelector("#chat-input");
const chatList = document.querySelector("#chat-list");
const friendRankScore = document.querySelector("#friend-rank-score");
const goalMessage = document.querySelector("#goal-message");
const weeklyPlanList = document.querySelector("#weekly-plan-list");
const planGoalTag = document.querySelector("#plan-goal-tag");
const planMessage = document.querySelector("#plan-message");
const todayPlanType = document.querySelector("#today-plan-type");
const todayPlanTitle = document.querySelector("#today-plan-title");
const todayPlanDetail = document.querySelector("#today-plan-detail");
const todayPlanDay = document.querySelector("#today-plan-day");
const todayPlanPlace = document.querySelector("#today-plan-place");
const todayPlanButton = document.querySelector("#today-plan-button");
const todayMeetupButton = document.querySelector("#today-meetup-button");
const editPlanDay = document.querySelector("#edit-plan-day");
const editPlanTitle = document.querySelector("#edit-plan-title");
const editPlanType = document.querySelector("#edit-plan-type");
const editPlanPlace = document.querySelector("#edit-plan-place");
const editPlanDetail = document.querySelector("#edit-plan-detail");
const editPlanMessage = document.querySelector("#edit-plan-message");
const meetupTime = document.querySelector("#meetup-time");
const meetupPlace = document.querySelector("#meetup-place");
const meetupFriends = document.querySelector("#meetup-friends");
const meetupTitle = document.querySelector("#meetup-title");
const meetupDetail = document.querySelector("#meetup-detail");
const meetupMessage = document.querySelector("#meetup-message");
const joinMeetupButton = document.querySelector("#join-meetup-button");
const placeStatusTag = document.querySelector("#place-status-tag");
const placeDetailName = document.querySelector("#place-detail-name");
const placeDetailTask = document.querySelector("#place-detail-task");
const placeDetailCondition = document.querySelector("#place-detail-condition");
const placeDetailReward = document.querySelector("#place-detail-reward");
const placeDetailStatus = document.querySelector("#place-detail-status");
const placeDetailLevel = document.querySelector("#place-detail-level");
const growthElements = {
  stamina: {
    value: document.querySelector("#stamina-value"),
    bar: document.querySelector("#stamina-bar"),
    label: "体力值",
  },
  strength: {
    value: document.querySelector("#strength-value"),
    bar: document.querySelector("#strength-bar"),
    label: "力量值",
  },
  agility: {
    value: document.querySelector("#agility-value"),
    bar: document.querySelector("#agility-bar"),
    label: "敏捷值",
  },
  persistence: {
    value: document.querySelector("#persistence-value"),
    bar: document.querySelector("#persistence-bar"),
    label: "坚持值",
  },
};
const mysteryRewards = [
  {
    name: "限时徽章：热血晨练",
    effect: "获得一个可以展示在奖励背包里的限时徽章。",
  },
  {
    name: "随机称号：夜跑闪电",
    effect: "角色称号更新为夜跑闪电。",
    title: "夜跑闪电",
  },
  {
    name: "队伍加成卡",
    effect: "小队积分额外 +30。",
    teamBonus: 30,
  },
  {
    name: "社团活动优先报名券",
    effect: "获得一次校园运动社团活动优先报名资格。",
  },
];
let temporaryTitle = "";
let meetupJoined = false;
let meetupCount = 2;

function getCurrentTasks() {
  return taskPlans[state.selectedGoal];
}

function getTodayIndex() {
  const currentDay = new Date().getDay();
  return currentDay === 0 ? 6 : currentDay - 1;
}

function getTodayDateKey() {
  return new Date().toISOString().slice(0, 10);
}

function getTodayPlan() {
  return state.weeklyPlan[getTodayIndex()];
}

function getTodayPlanKey() {
  const planItem = getTodayPlan();
  const dateKey = new Date().toISOString().slice(0, 10);
  return dateKey + "-" + getTodayIndex() + "-" + planItem.title + "-" + planItem.type + "-" + getPlanPlace(planItem);
}

function isTodayPlanCompleted() {
  return state.todayPlanCompleted && state.completedDateKey === getTodayDateKey();
}

function getPlanPlace(planItem) {
  if (planItem.place) {
    return planItem.place;
  }

  const text = String(planItem.title || "") + String(planItem.detail || "") + String(planItem.type || "");

  if (text.includes("体育馆")) {
    return "体育馆";
  }

  if (text.includes("操场")) {
    return "操场";
  }

  if (text.includes("宿舍")) {
    return "宿舍区";
  }

  if (text.includes("湖")) {
    return "校园湖";
  }

  if (text.includes("力量") || text.includes("核心") || text.includes("俯卧撑") || text.includes("深蹲")) {
    return "体育馆";
  }

  if (text.includes("拉伸") || text.includes("恢复") || text.includes("瑜伽") || text.includes("放松") || text.includes("减压")) {
    return "宿舍区";
  }

  if (text.includes("跑") || text.includes("跳绳")) {
    return "操场";
  }

  if (text.includes("散步") || text.includes("快走") || text.includes("慢走")) {
    return "校园湖";
  }

  return "操场";
}

function getPlanPlaceHint(planItem) {
  const placeName = getPlanPlace(planItem);
  return `完成后点亮：${placeName}`;
}

function getPlanGrowth(planItem) {
  const text = planItem.title + planItem.type;

  if (text.includes("力量") || text.includes("核心") || text.includes("俯卧撑") || text.includes("深蹲")) {
    return { strength: 24, persistence: 10 };
  }

  if (text.includes("拉伸") || text.includes("恢复") || text.includes("放松") || text.includes("减压") || text.includes("瑜伽")) {
    return { agility: 12, persistence: 12 };
  }

  if (text.includes("跳绳") || text.includes("敏捷") || text.includes("体能") || text.includes("循环")) {
    return { agility: 18, stamina: 14, persistence: 8 };
  }

  return { stamina: 20, persistence: 10 };
}

function createTaskFromPlan(planItem) {
  return {
    id: `weekly-${getTodayIndex()}-${planItem.title}`,
    title: planItem.title,
    detail: planItem.detail,
    xp: planItem.type === "恢复" ? 18 : 30,
    coins: planItem.type === "恢复" ? 8 : 12,
    place: getPlanPlace(planItem),
    growth: getPlanGrowth(planItem),
  };
}

function getPlaceLevel(placeName) {
  const count = state.placeProgress[placeName] || 0;

  if (count >= 5) {
    return 3;
  }

  if (count >= 3) {
    return 2;
  }

  if (count >= 1) {
    return 1;
  }

  return 0;
}

function getPlaceLevelText(placeName) {
  const count = state.placeProgress[placeName] || 0;
  const level = getPlaceLevel(placeName);

  if (level === 3) {
    return `Lv.3 · 已解锁专属徽章「${placeDetails[placeName].badge}」`;
  }

  if (level === 2) {
    return `Lv.2 · 已完成 ${count} 次，再完成 ${5 - count} 次解锁专属徽章`;
  }

  if (level === 1) {
    return `Lv.1 · 初次到达，再完成 ${3 - count} 次升级到 Lv.2`;
  }

  return "Lv.0 · 还未到达";
}

function renderTasks() {
  taskList.innerHTML = "";

  getCurrentTasks().forEach((task) => {
    const isDone = state.completedTasks.includes(task.id);
    const taskCard = document.createElement("article");
    taskCard.className = `task-card ${isDone ? "done" : ""}`;

    taskCard.innerHTML = `
      <div>
        <h3>${task.title}</h3>
        <p>${task.detail}</p>
      </div>
      <button type="button" ${isDone ? "disabled" : ""}>
        ${isDone ? "已完成" : "打卡"}
      </button>
    `;

    taskCard.querySelector("button").addEventListener("click", () => completeTask(task));
    taskList.appendChild(taskCard);
  });
}

function applyTaskEffects(task, teamScoreGain = 15) {
  state.xp += task.xp;
  state.coins += task.coins;
  state.teamScore += teamScoreGain;
  state.streak = Math.max(1, state.streak + 1);
  improveGrowth(task.growth);
  state.placeProgress[task.place] += 1;

  if (!state.litPlaces.includes(task.place)) {
    state.litPlaces.push(task.place);
  }

  mapMessage.textContent = `你完成了「${task.title}」，${task.place} 已点亮。`;
  renderPlaceDetail(task.place);
  growthMessage.textContent = getGrowthMessage(task);
  youStatus.textContent = "已打卡";
}

function completeTask(task) {
  if (state.completedTasks.includes(task.id)) {
    return;
  }

  state.completedTasks.push(task.id);
  applyTaskEffects(task);
  render();
}

function improveGrowth(growth) {
  Object.keys(growth).forEach((key) => {
    state.growth[key] = Math.min(100, state.growth[key] + growth[key]);
  });
}

function getGrowthMessage(task) {
  const parts = Object.keys(task.growth).map((key) => {
    return `${growthElements[key].label} +${task.growth[key]}`;
  });

  return `角色成长：${parts.join("，")}。`;
}

function getLevel() {
  return Math.floor(state.xp / 60) + 1;
}

function getPlayerTitle() {
  if (temporaryTitle) {
    return temporaryTitle;
  }

  if (state.growth.stamina >= 70) {
    return "耐力新星";
  }

  if (state.growth.strength >= 60) {
    return "力量觉醒者";
  }

  if (state.completedTasks.length >= 4) {
    return "校园疾风";
  }

  if (state.xp >= 80) {
    return "自律玩家";
  }

  if (state.completedTasks.length >= 1) {
    return "坚持新人";
  }

  return "运动新人";
}

function getCharacterForm() {
  if (state.growth.strength >= 60) {
    return "强壮形态";
  }

  if (state.growth.stamina >= 70) {
    return "耐力形态";
  }

  if (state.growth.agility >= 50) {
    return "敏捷形态";
  }

  if (state.growth.persistence >= 40) {
    return "自律形态";
  }

  return "初始形态";
}

function renderMap() {
  document.querySelectorAll(".map-place").forEach((placeButton) => {
    const placeName = placeButton.dataset.place;
    const level = getPlaceLevel(placeName);
    placeButton.classList.toggle("lit", level > 0);
    placeButton.innerHTML = `${placeName}<span>Lv.${level}</span>`;
  });

  const litCount = Object.keys(state.placeProgress).filter((placeName) => getPlaceLevel(placeName) > 0).length;
  placesLitElement.textContent = `${litCount}/4`;
}

function renderPlaceDetail(placeName) {
  const detail = placeDetails[placeName];
  const isLit = getPlaceLevel(placeName) > 0;

  placeDetailName.textContent = placeName;
  placeDetailTask.textContent = detail.task;
  placeDetailCondition.textContent = detail.condition;
  placeDetailReward.textContent = detail.reward;
  placeStatusTag.textContent = isLit ? "已点亮" : "未点亮";
  placeDetailLevel.textContent = getPlaceLevelText(placeName);
  placeDetailStatus.textContent = isLit
    ? `已点亮，已完成 ${state.placeProgress[placeName]} 次相关任务。`
    : "未点亮，完成相关任务后解锁。";
}

function renderBadges() {
  const badges = [
    { name: "晨光初醒", unlocked: state.completedTasks.length >= 1 },
    { name: "坚持新人", unlocked: state.streak >= 2 },
    { name: "校园疾风", unlocked: state.completedTasks.length >= 4 },
    { name: "最佳搭档", unlocked: state.teamScore >= 220 },
    { name: "耐力新星", unlocked: state.growth.stamina >= 70 },
    { name: "力量觉醒", unlocked: state.growth.strength >= 60 },
    { name: "晨跑先锋", unlocked: getPlaceLevel("操场") >= 3 },
    { name: "力量馆主", unlocked: getPlaceLevel("体育馆") >= 3 },
    { name: "自律起点", unlocked: getPlaceLevel("宿舍区") >= 3 },
    { name: "轻松行者", unlocked: getPlaceLevel("校园湖") >= 3 },
  ];

  badgeList.innerHTML = "";

  badges.forEach((badge) => {
    const badgeElement = document.createElement("span");
    badgeElement.className = `badge ${badge.unlocked ? "" : "locked"}`;
    badgeElement.textContent = badge.name;
    badgeList.appendChild(badgeElement);
  });
}

function renderGrowth() {
  Object.keys(state.growth).forEach((key) => {
    const value = state.growth[key];
    growthElements[key].value.textContent = value;
    growthElements[key].bar.style.width = `${value}%`;
  });

  characterForm.textContent = getCharacterForm();
}

function renderShop() {
  shopCoins.textContent = state.coins;

  document.querySelectorAll(".shop-button").forEach((button) => {
    const cost = Number(button.dataset.cost || 30);
    button.disabled = state.coins < cost;
  });

  inventoryEmpty.hidden = state.inventory.length > 0;
  inventoryList.innerHTML = "";

  state.inventory.forEach((reward) => {
    const item = document.createElement("span");
    item.className = "inventory-item";
    item.textContent = reward;
    inventoryList.appendChild(item);
  });
}

function render() {
  xpElement.textContent = state.xp;
  coinsElement.textContent = state.coins;
  teamScoreElement.textContent = state.teamScore;
  streakElement.textContent = state.streak;
  levelElement.textContent = getLevel();
  titleElement.textContent = getPlayerTitle();
  goalMessage.textContent = goalInfo[state.selectedGoal].message;
  document.querySelectorAll(".goal-button").forEach((button) => {
    button.classList.toggle("active", button.dataset.goal === state.selectedGoal);
  });

  renderTasks();
  renderMap();
  renderBadges();
  renderGrowth();
  renderShop();
  renderTeamGoal();
  renderLeaderboard();
  renderWeeklyPlan();
  renderTodayPlan();
}

function renderTeamGoal() {
  const target = 12;
  const progress = Math.min(target, state.completedTasks.length + 5);
  teamGoalBar.style.width = `${(progress / target) * 100}%`;
  teamGoalText.textContent = `当前进度 ${progress}/${target}`;
}

function renderLeaderboard() {
  friendRankScore.textContent = `${state.teamScore} 分`;
}

function renderWeeklyPlan() {
  const todayIndex = getTodayIndex();

  planGoalTag.textContent = `${goalInfo[state.selectedGoal].name}计划`;
  weeklyPlanList.innerHTML = "";

  state.weeklyPlan.forEach((item, index) => {
    const card = document.createElement("article");
    card.className = `plan-day-card ${index === todayIndex ? "today" : ""}`;
    card.innerHTML = `
      <div class="plan-day">${item.day}</div>
      <div>
        <h3>${item.title}</h3>
        <p>${item.detail}</p>
        <p class="plan-place-hint">${item.day === "周六" ? "小队挑战地点：" : "完成后点亮："}${getPlanPlace(item)}</p>
      </div>
      <span class="plan-type">${item.type}</span>
    `;
    weeklyPlanList.appendChild(card);
  });

  planMessage.textContent = `这是你的 7 天计划，首页今日计划会同步读取今天这一项。`;
}

function renderTodayPlan() {
  const planItem = getTodayPlan();

  todayPlanType.textContent = planItem.type;
  todayPlanTitle.textContent = planItem.title;
  todayPlanDetail.textContent = planItem.detail;
  todayPlanDay.textContent = `${planItem.day} · 来自你的 7 天计划`;
  todayPlanPlace.textContent = planItem.type === "社交"
    ? `小队挑战地点：${getPlanPlace(planItem)}，完成后点亮该地点`
    : getPlanPlaceHint(planItem);

  todayMeetupButton.classList.toggle("hidden", planItem.type !== "社交");

  if (planItem.type === "奖励") {
    todayPlanButton.textContent = isTodayPlanCompleted()
      ? "已领取奖励"
      : "领取周总结奖励";
  } else if (planItem.type === "恢复") {
    todayPlanButton.textContent = isTodayPlanCompleted()
      ? "已完成恢复打卡"
      : "完成恢复打卡";
  } else {
    todayPlanButton.textContent = isTodayPlanCompleted()
      ? "今日计划已完成"
      : "完成今日计划打卡";
  }

  todayPlanButton.disabled = isTodayPlanCompleted();
}

function completeTodayPlan() {
  const planItem = getTodayPlan();

  if (isTodayPlanCompleted()) {
    renderTodayPlan();
    return;
  }

  state.todayPlanCompleted = true;
  state.completedDateKey = getTodayDateKey();
  state.completedPlanKeys.push(getTodayPlanKey());

  if (planItem.type === "奖励") {
    state.coins += 20;
    state.xp += 20;
    state.streak = Math.max(1, state.streak + 1);
    improveGrowth({ persistence: 15 });
    growthMessage.textContent = "周总结奖励已领取：经验 +20，金币 +20，坚持值 +15。";
    youStatus.textContent = "已领取周总结";
    render();
    return;
  }

  const task = createTaskFromPlan(planItem);
  applyTaskEffects(task, planItem.type === "社交" ? 20 : 15);

  if (planItem.type === "社交") {
    growthMessage.textContent = `小队挑战打卡完成：经验 +${task.xp}，金币 +${task.coins}，小队积分 +20，${getGrowthMessage(task).replace("角色成长：", "")}，${task.place} 进度 +1。`;
    youStatus.textContent = "已完成小队挑战";
  }

  render();
}

function fillPlanEditor(index) {
  const planItem = state.weeklyPlan[index];
  editPlanDay.value = String(index);
  editPlanTitle.value = planItem.title;
  editPlanType.value = planItem.type;
  editPlanPlace.value = planItem.place || getPlanPlace(planItem);
  editPlanDetail.value = planItem.detail;
}

function syncPlanPlaceByType() {
  if (editPlanType.value === "力量" || editPlanType.value === "核心") {
    editPlanPlace.value = "体育馆";
  } else if (editPlanType.value === "恢复") {
    editPlanPlace.value = "宿舍区";
  } else if (editPlanType.value === "社交") {
    editPlanPlace.value = "操场";
  }
}

function savePlanEdit() {
  const index = Number(editPlanDay.value);
  const title = editPlanTitle.value.trim();
  const detail = editPlanDetail.value.trim();

  if (!title || !detail) {
    editPlanMessage.textContent = "请填写训练内容和说明。";
    return;
  }

  state.weeklyPlan[index] = {
    ...state.weeklyPlan[index],
    title,
    detail,
    type: editPlanType.value,
    place: editPlanPlace.value,
  };
  state.completedPlanKeys = [];
  editPlanMessage.textContent = `${state.weeklyPlan[index].day} 已更新，首页今日计划会同步变化。`;
  render();
}

function switchPage(targetPage) {
  document.querySelectorAll(".nav-button").forEach((navButton) => {
    navButton.classList.toggle("active", navButton.dataset.pageTarget === targetPage);
  });

  document.querySelectorAll(".page").forEach((page) => {
    page.classList.toggle("active", page.dataset.page === targetPage);
  });
}

function createMeetup() {
  const time = meetupTime.value;
  const place = meetupPlace.value;
  const friends = meetupFriends.value;
  const activity = place === "体育馆" ? "力量训练 30 分钟" : `${place}慢跑 20 分钟`;

  meetupJoined = false;
  meetupCount = friends === "全体小队成员" ? 3 : 2;
  meetupTitle.textContent = `${time}${activity}`;
  meetupDetail.textContent = `已邀请${friends}，已有 ${meetupCount} 人加入。`;
  meetupMessage.textContent = "约练已发起，队友可以确认参加。";
  joinMeetupButton.disabled = false;
  joinMeetupButton.textContent = "确认参加";
}

function joinMeetup() {
  if (meetupJoined) {
    return;
  }

  meetupJoined = true;
  meetupCount += 1;
  state.teamScore += 10;
  meetupDetail.textContent = `你已确认参加，当前已有 ${meetupCount} 人加入。`;
  meetupMessage.textContent = "确认成功，小队积分 +10。";
  joinMeetupButton.disabled = true;
  joinMeetupButton.textContent = "已参加";
  render();
}

function redeemReward(rewardName, cost) {
  if (state.coins < cost) {
    shopMessage.textContent = `金币不够，还差 ${cost - state.coins} 个金币。`;
    return;
  }

  state.coins -= cost;
  state.inventory.push(rewardName);
  shopMessage.textContent = `兑换成功：${rewardName}。`;
  render();
}

function openMysteryBox() {
  const cost = 30;

  if (state.coins < cost) {
    shopMessage.textContent = `金币不够，完成更多运动任务后再来开启盲盒。`;
    return;
  }

  const randomIndex = Math.floor(Math.random() * mysteryRewards.length);
  const reward = mysteryRewards[randomIndex];

  state.coins -= cost;
  state.inventory.push(reward.name);

  if (reward.teamBonus) {
    state.teamScore += reward.teamBonus;
  }

  if (reward.title) {
    temporaryTitle = reward.title;
  }

  shopMessage.textContent = `盲盒开启成功：${reward.name}。${reward.effect}`;
  render();
}

document.querySelector("#cheer-button").addEventListener("click", () => {
  state.teamScore += 5;
  cheerMessage.textContent = "你给小队发送了一次加油，小队积分 +5。";
  render();
});

document.querySelector("#quick-start-button").addEventListener("click", () => {
  switchPage("home");
  document.querySelector(".today-plan-card").scrollIntoView({ behavior: "smooth", block: "center" });
});

todayPlanButton.addEventListener("click", completeTodayPlan);

todayMeetupButton.addEventListener("click", () => {
  switchPage("team");
  meetupMessage.textContent = "今天是小队挑战日，可以在这里发起约练。";
});

document.querySelector("#remind-button").addEventListener("click", () => {
  remindMessage.textContent = "已提醒室友 A：小队任务还差一步，一起完成今天的运动。";
});

document.querySelector("#send-chat-button").addEventListener("click", () => {
  const message = chatInput.value.trim();

  if (!message) {
    return;
  }

  const chatItem = document.createElement("p");
  chatItem.innerHTML = `<strong>你：</strong>${message}`;
  chatList.appendChild(chatItem);
  chatInput.value = "";
});

document.querySelector("#create-meetup-button").addEventListener("click", createMeetup);

joinMeetupButton.addEventListener("click", joinMeetup);

editPlanDay.addEventListener("change", () => {
  fillPlanEditor(Number(editPlanDay.value));
});

editPlanType.addEventListener("change", syncPlanPlaceByType);

document.querySelector("#save-plan-button").addEventListener("click", savePlanEdit);

document.querySelector("#reset-button").addEventListener("click", () => {
  state.xp = 0;
  state.coins = 0;
  state.teamScore = 180;
  state.selectedGoal = "fatLoss";
  state.weeklyPlan = clonePlanForGoal("fatLoss");
  state.completedPlanKeys = [];
  state.todayPlanCompleted = false;
  state.completedDateKey = "";
  state.streak = 0;
  state.completedTasks = [];
  state.litPlaces = [];
  state.placeProgress = { ...initialPlaceProgress };
  state.growth = {
    stamina: 0,
    strength: 0,
    agility: 0,
    persistence: 0,
  };
  state.inventory = [];
  temporaryTitle = "";
  meetupJoined = false;
  meetupCount = 2;
  mapMessage.textContent = "完成对应任务后，地点会自动点亮。";
  growthMessage.textContent = "完成不同类型的运动任务，角色属性会同步成长。";
  cheerMessage.textContent = "";
  shopMessage.textContent = "";
  meetupTitle.textContent = "今晚 8 点操场慢跑 20 分钟";
  meetupDetail.textContent = "已邀请阿晴、小周，已有 2 人加入。";
  meetupMessage.textContent = "";
  joinMeetupButton.disabled = false;
  joinMeetupButton.textContent = "确认参加";
  youStatus.textContent = "待打卡";
  renderPlaceDetail("操场");
  render();
});

document.querySelectorAll(".shop-button[data-reward]").forEach((button) => {
  button.addEventListener("click", () => {
    redeemReward(button.dataset.reward, Number(button.dataset.cost));
  });
});

document.querySelector("#mystery-box-button").addEventListener("click", openMysteryBox);

document.querySelectorAll(".goal-button").forEach((button) => {
  button.addEventListener("click", () => {
    state.selectedGoal = button.dataset.goal;
    state.weeklyPlan = clonePlanForGoal(state.selectedGoal);
    state.completedPlanKeys = [];
    state.completedTasks = [];
    state.litPlaces = [];
    mapMessage.textContent = "目标已更新，完成新任务后会点亮对应地点。";
    growthMessage.textContent = `已切换为「${goalInfo[state.selectedGoal].name}」目标，你的 7 天计划已更新。`;
    youStatus.textContent = "待打卡";
    render();
  });
});

document.querySelectorAll(".nav-button").forEach((button) => {
  button.addEventListener("click", () => {
    switchPage(button.dataset.pageTarget);
  });
});

document.querySelectorAll(".map-place").forEach((placeButton) => {
  placeButton.addEventListener("click", () => {
    const placeName = placeButton.dataset.place;
    const isLit = getPlaceLevel(placeName) > 0;
    renderPlaceDetail(placeName);
    mapMessage.textContent = isLit
      ? `${placeName} 已经被你点亮了。`
      : `${placeName} 还没点亮，完成相关任务就可以解锁。`;
  });
});

renderPlaceDetail("操场");
fillPlanEditor(0);
render();
