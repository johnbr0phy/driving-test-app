import { StateLandingInfo } from "./stateLandingData";

// Korean landing-page copy for Tigertest. Coverage is intentionally limited to
// the 10 states listed in koStates.ts. Only the same fields the Vietnamese
// mirror translates are localized here (retakeWaitTime, retakeInfo,
// notableRules, onlineTestInfo, examManualChapters); handbook names/URLs, state
// names, and neighboringSlugs stay in their standard English forms.
export const stateLandingDataKo: Record<string, StateLandingInfo> = {
  CA: {
    retakeWaitTime: "7일",
    retakeInfo: "미성년자는 지식 시험에 불합격하면 불합격한 날을 제외하고 7일을 기다려야 재응시할 수 있습니다. 세 번의 응시 기회가 있으며, 그 후에는 다시 신청해야 합니다.",
    handbookUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/",
    handbookName: "California Driver Handbook",
    notableRules: [
      "캘리포니아는 도로주행 시험 전에 50시간의 보호자 동반 운전 연습(야간 10시간 포함)을 요구합니다.",
      "18세 미만 임시 면허 소지자는 첫 12개월 동안 25세 이상 정식 면허 소지자가 동승하지 않으면 20세 미만 승객을 태울 수 없습니다.",
      "캘리포니아의 18세 미만 필기시험은 46문제이며, 합격하려면 38문제(83%)를 맞혀야 합니다."
    ],
    neighboringSlugs: ["oregon", "nevada", "arizona"],
    onlineTestInfo: "California DMV에 문의하세요. 온라인 시험 규정은 자주 바뀌며, Tigertest는 아직 공식 출처로 California의 현행 규정을 확인하지 못했습니다."
  },
  NY: {
    retakeWaitTime: "1일",
    retakeInfo: "재응시 대기 기간과 수수료는 New York DMV에 문의하세요. Tigertest는 아직 공식 출처로 이를 확인하지 못했습니다.",
    handbookUrl: "https://dmv.ny.gov/driver-license/drivers-manual",
    handbookName: "New York State Driver's Manual",
    notableRules: [
      "뉴욕 DMV는 클래스 D 허가 시험을 20개 언어로 제공합니다.",
      "18세 미만 주니어 면허 소지자에게는 지역에 따라 운전 가능 지역과 시간대 제한이 적용됩니다."
    ],
    neighboringSlugs: ["new-jersey", "pennsylvania", "connecticut", "massachusetts", "vermont"],
    onlineTestInfo: "네, 18세 미만이라면 가능합니다. DMV에서 온라인으로 허가 시험을 볼 수 있는 선택권을 제공합니다. 18세 이상 신청자는 DMV 사무소에서 시험을 봅니다.",
    examManualChapters: "뉴욕주 DMV에 따르면 필기시험 문제는 New York State Driver's Manual의 4장부터 11장까지에서 출제됩니다. 도로 표지판·신호·차선 표시, 교차로와 회전, 안전 운전과 추월 요령, 방어 운전, 도로 함께 쓰기, 음주 및 약물의 영향, 주차 규정, 비상 상황 대처가 여기에 포함됩니다. Tigertest의 뉴욕 연습문제 200개도 같은 자료를 바탕으로 만들었기 때문에, 틀린 문제는 공식 교본에서 바로 찾아 확인할 수 있습니다."
  },
  NJ: {
    retakeWaitTime: "14일",
    retakeInfo: "재응시 대기 기간과 수수료는 New Jersey MVC에 문의하세요. Tigertest는 아직 공식 출처로 이를 확인하지 못했습니다.",
    handbookUrl: "https://www.nj.gov/mvc/pdf/license/drivermanual.pdf",
    handbookName: "New Jersey Driver Manual",
    notableRules: [
      "뉴저지 필기시험은 50문제이며 합격하려면 80%를 받아야 합니다.",
      "GDL 임시 면허 소지자는 오후 11시 1분부터 오전 5시까지 운전할 수 없고 승객도 1명까지만 태울 수 있습니다."
    ],
    neighboringSlugs: ["new-york", "pennsylvania", "delaware"],
    onlineTestInfo: "뉴저지 지식 시험은 예약 후 MVC 운전 시험 센터에서 봅니다."
  },
  VA: {
    retakeWaitTime: "15일",
    retakeInfo: "18세 미만이면 재응시까지 만 15일을 기다려야 합니다. 18세 이상이면 하루에 한 번 응시할 수 있습니다. 세 번 불합격하면 운전 교육 과정의 이론 수업을 이수해야 합니다.",
    handbookUrl: "https://www.dmv.virginia.gov/drivers/manuals.asp",
    handbookName: "Virginia Driver's Manual",
    notableRules: [
      "버지니아는 도로주행 시험을 보기 전에 임시 면허를 최소 9개월간 보유하도록 요구합니다.",
      "버지니아는 45시간의 보호자 동반 운전(야간 15시간)을 요구합니다.",
      "버지니아 임시 면허는 만 15세 6개월부터 취득할 수 있으며, 면허 발급 전에 필기시험에 합격해야 합니다."
    ],
    neighboringSlugs: ["maryland", "district-of-columbia", "west-virginia", "kentucky", "north-carolina"],
    onlineTestInfo: "버지니아 지식 시험은 DMV 고객 서비스 센터의 컴퓨터 또는 참여 고등학교의 교실에서 봅니다."
  },
  WA: {
    retakeWaitTime: "1일",
    retakeInfo: "불합격하면 재응시 전에 대기 기간이 있을 수 있습니다. 시험 장소에 문의하세요.",
    handbookUrl: "https://www.dol.wa.gov/driver-licenses-permits-ids/drivers-guide",
    handbookName: "Washington Driver Guide",
    notableRules: [
      "워싱턴은 18세 미만 초보 운전자 전원에게 중간 단계 면허(IDL)를 요구하며, 승객과 야간 운전에 제한이 적용됩니다.",
      "임시 면허 소지자는 면허를 최소 6개월간 보유하고 승인된 운전 교육을 이수해야 합니다.",
      "워싱턴은 최소 50시간의 보호자 동반 운전 연습(야간 10시간)을 요구합니다."
    ],
    neighboringSlugs: ["oregon", "idaho"],
    onlineTestInfo: "워싱턴 지식 시험은 운전 교육 및 시험 장소에서 예약하세요."
  },
  GA: {
    retakeWaitTime: "1일",
    retakeInfo: "재응시하려면 최소 하루를 기다려야 하며, 두 번째 이후 불합격 시에는 최소 7일을 기다려야 합니다. 응시할 때마다 수수료를 냅니다.",
    handbookUrl: "https://dds.georgia.gov/drivers-manual",
    handbookName: "Georgia DDS Driver's Manual",
    notableRules: [
      "조지아의 'Joshua's Law'에 따라 18세 미만 운전자는 40시간의 보호자 동반 운전(야간 6시간)을 이수해야 합니다.",
      "18세 미만 운전자는 첫 6개월 동안 가족이 아닌 21세 미만 승객을 3명 넘게 태울 수 없습니다."
    ],
    neighboringSlugs: ["florida", "alabama", "tennessee", "north-carolina", "south-carolina"],
    onlineTestInfo: "Georgia DDS에 문의하세요. 온라인 시험 규정은 자주 바뀌며, Tigertest는 아직 공식 출처로 Georgia의 현행 규정을 확인하지 못했습니다."
  },
  IL: {
    retakeWaitTime: "1일",
    retakeInfo: "재응시 대기 기간과 수수료는 Illinois SOS에 문의하세요. Tigertest는 아직 공식 출처로 이를 확인하지 못했습니다.",
    handbookUrl: "https://www.ilsos.gov/publications/pdf_publications/dsd_a112.pdf",
    handbookName: "Illinois Rules of the Road",
    notableRules: [
      "일리노이는 18세 미만 임시 면허 소지자에게 시험 전 최소 9개월간 면허를 보유하도록 요구합니다.",
      "18세 미만 운전자는 오후 10시(주말은 오후 11시)부터 오전 6시까지 운전할 수 없습니다.",
      "일리노이의 모든 운전자는 면허를 갱신할 때마다 시력 검사를 통과해야 합니다."
    ],
    neighboringSlugs: ["indiana", "wisconsin", "iowa", "missouri", "kentucky"],
    onlineTestInfo: "Illinois SOS에 문의하세요. 온라인 시험 규정은 자주 바뀌며, Tigertest는 아직 공식 출처로 Illinois의 현행 규정을 확인하지 못했습니다."
  },
  MD: {
    retakeWaitTime: "7일",
    retakeInfo: "메릴랜드 지식 시험에 불합격하면 다음 날 재응시할 수 있습니다.",
    handbookUrl: "https://mva.maryland.gov/pages/driver-manuals.aspx",
    handbookName: "Maryland Driver's Manual",
    notableRules: [
      "메릴랜드는 도로주행 시험 전에 60시간의 보호자 동반 운전(야간 10시간)을 요구합니다."
    ],
    neighboringSlugs: ["delaware", "pennsylvania", "virginia", "west-virginia", "district-of-columbia"],
    onlineTestInfo: "아니요. 메릴랜드 지식 시험은 MVA 사무소에서 봐야 합니다."
  },
  TX: {
    retakeWaitTime: "1일",
    retakeInfo: "재응시 대기 기간과 수수료는 Texas DPS에 문의하세요. Tigertest는 아직 공식 출처로 이를 확인하지 못했습니다.",
    handbookUrl: "https://www.dps.texas.gov/section/driver-license/texas-driver-handbook",
    handbookName: "Texas Driver Handbook",
    notableRules: [
      "텍사스는 주의 분산 운전에 관한 무료 온라인 교육인 Impact Texas Drivers(iTD) 과정 이수를 요구합니다.",
      "텍사스는 25세 미만 운전자에게 30시간의 이론 교육과 44시간의 실습 운전 교육을 요구합니다.",
      "18세 미만 임시 면허 소지자는 자정부터 오전 5시까지 운전할 수 없고 21세 미만 승객을 1명 넘게 태울 수 없습니다."
    ],
    neighboringSlugs: ["new-mexico", "oklahoma", "arkansas", "louisiana"],
    onlineTestInfo: "네. 텍사스에서는 25세 미만 최초 신청자에 한해 승인된 운전 교육 과정 제공업체를 통해 온라인으로 필기시험을 볼 수 있습니다."
  },
  PA: {
    retakeWaitTime: "1일",
    retakeInfo: "펜실베이니아 지식 시험에 불합격하면 다음 영업일에 재응시할 수 있습니다.",
    handbookUrl: "https://www.dot.state.pa.us/Public/DVSPubsForms/BDL/BDL%20Manuals/Manuals/PA%20Drivers%20Manual%20By%20Chapter/English/PUB%2095.pdf",
    handbookName: "Pennsylvania Driver's Manual",
    notableRules: [
      "임시 면허 소지자는 65시간의 보호자 동반 운전(야간 10시간, 악천후 5시간)을 기록해야 합니다.",
      "주니어 면허 소지자는 오후 11시부터 오전 5시까지 운전할 수 없습니다."
    ],
    neighboringSlugs: ["new-york", "new-jersey", "delaware", "maryland", "ohio"],
    onlineTestInfo: "아니요. 펜실베이니아 지식 시험은 PennDOT 운전면허 센터에서 봅니다."
  }
};

export function getStateLandingInfoKo(code: string): StateLandingInfo | undefined {
  return stateLandingDataKo[code];
}
