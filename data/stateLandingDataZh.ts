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
      "18岁以下的临时驾照持有人在前12个月内不得搭载20岁以下的乘客，除非有25岁或以上的持照驾驶人陪同。"
    ],
    neighboringSlugs: ["oregon", "nevada", "arizona"],
    onlineTestInfo: ""
  },
  NY: {
    passRule: "20道题中至少答对14道，其中4道交通标志题至少答对2道。",
    retakeWaitTime: "1天",
    retakeInfo: "",
    handbookUrl: "https://dmv.ny.gov/new-york-state-drivers-manual-practice-tests",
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
    retakeInfo: "如果未通过，7天后可以重考。",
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
    retakeInfo: "",
    handbookUrl: "https://www.mass.gov/lists/drivers-manuals",
    handbookName: "Massachusetts Driver's Manual",
    notableRules: [
      "18岁以下的驾驶人持有青少年驾照（JOL），在搭载乘客和夜间驾驶方面有限制。",
      "JOL持有者在没有父母或监护人陪同时不得在凌晨12:30至5:00之间驾驶，并且在前6个月内不得搭载18岁以下的乘客（直系亲属除外）。"
    ],
    neighboringSlugs: ["connecticut", "rhode-island", "new-hampshire", "new-york", "vermont"],
    onlineTestInfo: "可以。您可以在线或在RMV服务中心参加学习许可考试。在线考试需要使用带摄像头的电脑，不能使用手机或平板电脑。"
  },
  WA: {
    retakeWaitTime: "4小时",
    retakeInfo: "如果未通过华盛顿州的知识考试，第二次考试前须至少等待4小时。从第三次考试起，每天只能考一次。",
    handbookUrl: "https://dol.wa.gov/driver-licenses-and-permits/driver-training-and-testing/driver-guides",
    handbookName: "Washington Driver Guide",
    notableRules: [
      "华盛顿州要求所有18岁以下的新驾驶人持有中级驾照（IDL），并对搭载乘客和夜间驾驶有限制。",
      "临时驾照持有人必须持证至少6个月，并完成经批准的驾驶培训。",
      "华盛顿州要求至少50小时有人监督的驾驶练习（其中10小时为夜间驾驶）。",
      "自2026年11月1日起，25岁以下首次申请华盛顿州驾照的人必须通过一门免费的施工区和应急救援人员安全网上课程，才能取得驾照。",
      "自2027年1月1日起，首次申请华盛顿州驾照的18岁申请人必须完成驾驶教育课程。该规定每年扩大一个年龄段，到2030年覆盖所有22岁以下的申请人。"
    ],
    neighboringSlugs: ["oregon", "idaho"],
    onlineTestInfo: "请在驾驶培训和考试点预约华盛顿州的知识考试。"
  },
  PA: {
    retakeWaitTime: "1天",
    retakeInfo: "如果未通过宾夕法尼亚州的知识考试，您可以在下一个工作日重考。",
    handbookUrl: "https://www.pa.gov/agencies/dmv/driver-services/pennsylvania-drivers-manual",
    handbookName: "Pennsylvania Driver's Manual",
    notableRules: [
      "临时驾照持有人必须记录65小时有人监督的驾驶（其中10小时为夜间驾驶，5小时在恶劣天气下驾驶）。",
      "初级驾照持有人不得在晚上11:00至早上5:00之间驾驶。"
    ],
    neighboringSlugs: ["new-york", "new-jersey", "delaware", "maryland", "ohio"],
    onlineTestInfo: "不可以。宾夕法尼亚州的知识考试在PennDOT驾照中心进行。"
  },
  MD: {
    retakeWaitTime: "1天",
    retakeInfo: "如果您首次未通过马里兰州的知识考试，在有可预约名额的情况下，可以在下一个工作日重考。未通过两次或以上后，须等待至少七个日历日才能重考。",
    handbookUrl: "https://mva.maryland.gov/licenses-ids/driver-education-safety/maryland-drivers-manuals",
    handbookName: "Maryland Driver's Manual",
    notableRules: [
      "马里兰州要求在参加路考之前完成60小时有人监督的驾驶（其中10小时为夜间驾驶）。",
      "马里兰州的知识考试现在包含摩托车安全意识方面的题目。"
    ],
    neighboringSlugs: ["delaware", "pennsylvania", "virginia", "west-virginia", "district-of-columbia"],
    onlineTestInfo: "不可以。马里兰州的知识考试须在MVA办公室参加。"
  },
  VA: {
    passRule: "考试分两部分：10道交通标志题必须全部答对，30道常识题中至少答对24道。",
    retakeWaitTime: "15天",
    retakeInfo: "如果您未满18岁，须等满15天才能重考。如果您年满18岁，每天可以考一次。三次未通过后，您须完成驾驶培训课程的课堂部分。",
    handbookUrl: "https://www.dmv.virginia.gov/licenses-ids/exams/manual",
    handbookName: "Virginia Driver's Manual",
    notableRules: [
      "弗吉尼亚州要求18岁以下的学习许可证持有者至少持有许可证9个月后才能获得驾照。",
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
