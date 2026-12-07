import { StateLandingInfo } from "./stateLandingData";

// Simplified Chinese (简体中文) landing-page copy for Tigertest. Coverage is
// intentionally limited to the states listed in zhStates.ts. Only the same
// fields the Korean and Vietnamese mirrors translate are localized here
// (retakeWaitTime, retakeInfo, notableRules, onlineTestInfo,
// examManualChapters); handbook names/URLs, state names, and neighboringSlugs
// stay in their standard English forms. The copy is machine-translated and
// pending native review.
export const stateLandingDataZh: Record<string, StateLandingInfo> = {
  CA: {
    retakeWaitTime: "7天",
    retakeInfo: "未成年人在知识考试未通过后须等待7天才能重考，不包括未通过的当天。您有三次考试机会，之后须重新申请。",
    handbookUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/",
    handbookName: "California Driver Handbook",
    notableRules: [
      "加州要求在参加路考之前完成50小时有人监督的驾驶练习（其中10小时为夜间驾驶）。",
      "18岁以下的临时驾照持有人在前12个月内不得搭载20岁以下的乘客，除非有25岁或以上的持照驾驶人陪同。",
      "加州18岁以下申请人的笔试共46道题，您需要答对38题（83%）才能通过。"
    ],
    neighboringSlugs: ["oregon", "nevada", "arizona"],
    onlineTestInfo: "请咨询California DMV。在线考试的规定经常变化，Tigertest尚未通过官方来源确认California的现行规定。"
  },
  NY: {
    retakeWaitTime: "1天",
    retakeInfo: "请向New York DMV咨询重考的等待时间和费用。Tigertest尚未通过官方来源确认这些信息。",
    handbookUrl: "https://dmv.ny.gov/driver-license/drivers-manual",
    handbookName: "New York State Driver's Manual",
    notableRules: [
      "纽约州DMV提供20种语言的D类许可考试。",
      "18岁以下的初级驾照持有人在驾驶地区和时段上有限制，具体规定因地区而异。"
    ],
    neighboringSlugs: ["new-jersey", "pennsylvania", "connecticut", "massachusetts", "vermont"],
    onlineTestInfo: "可以，如果您未满18岁：DMV允许您在线参加许可考试。年满18岁的申请人须在DMV办公室考试。",
    examManualChapters: "根据纽约州DMV的说明，笔试内容出自New York State Driver's Manual的第4章至第11章，涵盖交通标志、信号和车道标线，路口与转弯，安全驾驶与超车技巧，防御性驾驶，与其他道路使用者共享道路，酒精和其他药物的影响，停车规定以及紧急情况的处理。Tigertest的200道纽约州练习题也是根据同样的资料编写的，因此答错的题目都可以直接对照官方手册查证。"
  },
  NJ: {
    retakeWaitTime: "14天",
    retakeInfo: "请向New Jersey MVC咨询重考的等待时间和费用。Tigertest尚未通过官方来源确认这些信息。",
    handbookUrl: "https://www.nj.gov/mvc/pdf/license/drivermanual.pdf",
    handbookName: "New Jersey Driver Manual",
    notableRules: [
      "新泽西州笔试共50道题，需要达到80%才能通过。",
      "GDL临时驾照持有人不得在晚上11:01至早上5:00之间驾驶，并且只能搭载1名额外乘客。"
    ],
    neighboringSlugs: ["new-york", "pennsylvania", "delaware"],
    onlineTestInfo: "新泽西州的知识考试须预约后在MVC驾驶考试中心参加。"
  },
  MA: {
    retakeWaitTime: "1天",
    retakeInfo: "请向Massachusetts RMV咨询重考的等待时间和费用。Tigertest尚未通过官方来源确认这些信息。",
    handbookUrl: "https://www.mass.gov/lists/drivers-manuals",
    handbookName: "Massachusetts Driver's Manual",
    notableRules: [
      "18岁以下的驾驶人持有青少年驾照（JOL），在搭载乘客和夜间驾驶方面有限制。",
      "JOL持有人不得在凌晨12:30至早上5:00之间驾驶，并且在前6个月内不得搭载18岁以下的乘客（兄弟姐妹除外）。"
    ],
    neighboringSlugs: ["connecticut", "rhode-island", "new-hampshire", "new-york", "vermont"],
    onlineTestInfo: "可以。您可以在线或在RMV服务中心参加学习许可考试。在线考试需要使用带摄像头的电脑，不能使用手机或平板电脑。"
  },
  WA: {
    retakeWaitTime: "1天",
    retakeInfo: "如果未通过，重考前可能有等待期。请咨询您的考试点。",
    handbookUrl: "https://www.dol.wa.gov/driver-licenses-permits-ids/drivers-guide",
    handbookName: "Washington Driver Guide",
    notableRules: [
      "华盛顿州要求所有18岁以下的新驾驶人持有中级驾照（IDL），并对搭载乘客和夜间驾驶有限制。",
      "临时驾照持有人必须持证至少6个月，并完成经批准的驾驶培训。",
      "华盛顿州要求至少50小时有人监督的驾驶练习（其中10小时为夜间驾驶）。"
    ],
    neighboringSlugs: ["oregon", "idaho"],
    onlineTestInfo: "请在驾驶培训和考试点预约华盛顿州的知识考试。"
  },
  PA: {
    retakeWaitTime: "1天",
    retakeInfo: "如果未通过宾夕法尼亚州的知识考试，您可以在下一个工作日重考。",
    handbookUrl: "https://www.dot.state.pa.us/Public/DVSPubsForms/BDL/BDL%20Manuals/Manuals/PA%20Drivers%20Manual%20By%20Chapter/English/PUB%2095.pdf",
    handbookName: "Pennsylvania Driver's Manual",
    notableRules: [
      "临时驾照持有人必须记录65小时有人监督的驾驶（其中10小时为夜间驾驶，5小时在恶劣天气下驾驶）。",
      "初级驾照持有人不得在晚上11:00至早上5:00之间驾驶。"
    ],
    neighboringSlugs: ["new-york", "new-jersey", "delaware", "maryland", "ohio"],
    onlineTestInfo: "不可以。宾夕法尼亚州的知识考试在PennDOT驾照中心进行。"
  },
  MD: {
    retakeWaitTime: "7天",
    retakeInfo: "如果未通过马里兰州的知识考试，您可以在第二天重考。",
    handbookUrl: "https://mva.maryland.gov/pages/driver-manuals.aspx",
    handbookName: "Maryland Driver's Manual",
    notableRules: [
      "马里兰州要求在参加路考之前完成60小时有人监督的驾驶（其中10小时为夜间驾驶）。"
    ],
    neighboringSlugs: ["delaware", "pennsylvania", "virginia", "west-virginia", "district-of-columbia"],
    onlineTestInfo: "不可以。马里兰州的知识考试须在MVA办公室参加。"
  },
  VA: {
    retakeWaitTime: "15天",
    retakeInfo: "如果您未满18岁，须等满15天才能重考。如果您年满18岁，每天可以考一次。三次未通过后，您须完成驾驶培训课程的课堂部分。",
    handbookUrl: "https://www.dmv.virginia.gov/drivers/manuals.asp",
    handbookName: "Virginia Driver's Manual",
    notableRules: [
      "弗吉尼亚州要求临时驾照持有人在参加路考前持证至少9个月。",
      "弗吉尼亚州要求45小时有人监督的驾驶（其中15小时为夜间驾驶）。",
      "弗吉尼亚州的学习驾照最早可在15岁6个月时申请，并且必须先通过笔试才能领取。"
    ],
    neighboringSlugs: ["maryland", "district-of-columbia", "west-virginia", "kentucky", "north-carolina"],
    onlineTestInfo: "弗吉尼亚州的知识考试在DMV客户服务中心的电脑上进行，或在参与计划的高中教室内进行。"
  }
};

export function getStateLandingInfoZh(code: string): StateLandingInfo | undefined {
  return stateLandingDataZh[code];
}
