import { StateLandingInfo } from "./stateLandingData";

// Vietnamese landing-page copy for Tigertest. Coverage is intentionally
// limited to the 10 states whose DMV offers the real knowledge test in
// Vietnamese: CA, WA, OR, AZ, VA, GA, MA, PA, MN, MD. Only the same fields the
// Spanish mirror translates are localized here (retakeWaitTime, retakeInfo,
// notableRules, onlineTestInfo); handbook names/URLs, state names, and
// neighboringSlugs stay in their standard English forms.
export const stateLandingDataVi: Record<string, StateLandingInfo> = {
  AZ: {
    retakeWaitTime: "Ngày làm việc kế tiếp",
    retakeInfo: "Hãy hỏi MVD của Arizona về thời gian chờ và lệ phí thi lại. Tigertest chưa xác nhận các thông tin này với nguồn chính thức.",
    handbookUrl: "https://azdot.gov/mvd/driver-services/driver-license-information/arizona-driver-license-manual",
    handbookName: "Arizona Driver License Manual",
    notableRules: [
      "Bằng lái xe của Arizona không hết hạn cho đến khi bạn 65 tuổi.",
      "Hệ thống Giấy phép Lái xe Từng bước (Graduated Driver License) của Arizona hạn chế hành khách dưới 18 tuổi và việc lái xe ban đêm trong 6 tháng đầu.",
      "Arizona cấm sử dụng điện thoại di động cầm tay khi lái xe đối với tất cả các tài xế."
    ],
    neighboringSlugs: ["california", "nevada", "utah", "new-mexico", "colorado"],
    onlineTestInfo: "Có. Arizona cung cấp Permit Test @ Home qua AZMVDNow.gov. Bạn cũng có thể thi tại văn phòng MVD hoặc tại đơn vị bên thứ ba được ủy quyền."
  },
  CA: {
    retakeWaitTime: "7 ngày",
    retakeInfo: "Người chưa thành niên phải chờ 7 ngày để thi lại bài thi kiến thức bị rớt, không tính ngày bị rớt. Bạn có ba lần thi trước khi phải nộp đơn lại.",
    handbookUrl: "https://www.dmv.ca.gov/portal/handbook/california-driver-handbook/",
    handbookName: "California Driver Handbook",
    notableRules: [
      "California yêu cầu 50 giờ lái xe có giám sát (10 giờ vào ban đêm) trước khi tham gia bài thi thực hành lái xe.",
      "Người có bằng lái tạm thời dưới 18 tuổi không được chở hành khách dưới 20 tuổi trong 12 tháng đầu, trừ khi có tài xế từ 25 tuổi trở lên đi cùng.",
      "Bài thi viết của California cho người dưới 18 tuổi có 46 câu hỏi, và bạn cần trả lời đúng 38 câu (83%) để đậu."
    ],
    neighboringSlugs: ["oregon", "nevada", "arizona"],
    onlineTestInfo: "Hãy hỏi DMV của California. Quy định về thi trực tuyến thay đổi thường xuyên, và Tigertest chưa xác nhận quy định hiện hành của California với nguồn chính thức."
  },
  GA: {
    retakeWaitTime: "1 ngày",
    retakeInfo: "Bạn phải chờ ít nhất một ngày để thi lại, và ít nhất 7 ngày sau lần rớt thứ hai trở đi. Bạn trả lệ phí mỗi lần thi.",
    handbookUrl: "https://dds.georgia.gov/drivers-manual",
    handbookName: "Georgia DDS Driver's Manual",
    notableRules: [
      "Luật Joshua của Georgia yêu cầu tài xế dưới 18 tuổi hoàn thành 40 giờ lái xe có giám sát (6 giờ vào ban đêm).",
      "Tài xế dưới 18 tuổi không được chở quá 3 hành khách dưới 21 tuổi không phải là người thân trong 6 tháng đầu."
    ],
    neighboringSlugs: ["florida", "alabama", "tennessee", "north-carolina", "south-carolina"],
    onlineTestInfo: "Hãy hỏi DDS của Georgia. Quy định về thi trực tuyến thay đổi thường xuyên, và Tigertest chưa xác nhận quy định hiện hành của Georgia với nguồn chính thức."
  },
  MA: {
    retakeWaitTime: "1 ngày",
    retakeInfo: "Hãy hỏi RMV của Massachusetts về thời gian chờ và lệ phí thi lại. Tigertest chưa xác nhận các thông tin này với nguồn chính thức.",
    handbookUrl: "https://www.mass.gov/lists/drivers-manuals",
    handbookName: "Massachusetts Driver's Manual",
    notableRules: [
      "Tài xế dưới 18 tuổi có Bằng lái Junior (Junior Operator License, JOL) với các hạn chế về hành khách và lái xe ban đêm.",
      "Người có JOL không được lái xe trong khoảng thời gian từ 12:30 sáng đến 5:00 sáng và không được chở hành khách dưới 18 tuổi (trừ anh chị em ruột) trong 6 tháng đầu."
    ],
    neighboringSlugs: ["connecticut", "rhode-island", "new-hampshire", "new-york", "vermont"],
    onlineTestInfo: "Có. Bạn có thể thi lấy giấy phép tập lái trực tuyến hoặc tại Trung tâm Dịch vụ RMV. Bài thi trực tuyến cần máy tính có camera, không dùng điện thoại hay máy tính bảng."
  },
  MD: {
    retakeWaitTime: "7 ngày",
    retakeInfo: "Nếu rớt bài thi kiến thức của Maryland, bạn có thể thi lại vào ngày hôm sau.",
    handbookUrl: "https://mva.maryland.gov/pages/driver-manuals.aspx",
    handbookName: "Maryland Driver's Manual",
    notableRules: [
      "Maryland yêu cầu 60 giờ lái xe có giám sát (10 giờ vào ban đêm) trước khi tham gia bài thi thực hành lái xe."
    ],
    neighboringSlugs: ["delaware", "pennsylvania", "virginia", "west-virginia", "district-of-columbia"],
    onlineTestInfo: "Không. Bài thi kiến thức của Maryland được thi tại văn phòng MVA."
  },
  MN: {
    retakeWaitTime: "1 ngày",
    retakeInfo: "Hãy hỏi DVS của Minnesota về thời gian chờ và lệ phí thi lại. Tigertest chưa xác nhận các thông tin này với nguồn chính thức.",
    handbookUrl: "https://dps.mn.gov/divisions/dvs/forms-documents/Pages/drivers-manual.aspx",
    handbookName: "Minnesota Driver's Manual",
    notableRules: [
      "Minnesota cấm mọi hình thức sử dụng điện thoại di động (cầm tay và rảnh tay) đối với tài xế dưới 18 tuổi.",
      "Người có bằng lái tạm thời dưới 18 tuổi không được lái xe trong khoảng thời gian từ nửa đêm đến 5:00 sáng trong 6 tháng đầu.",
      "Minnesota yêu cầu người có giấy phép tập lái giữ giấy phép ít nhất 6 tháng và hoàn thành 40 giờ lái xe có giám sát."
    ],
    neighboringSlugs: ["wisconsin", "iowa", "south-dakota", "north-dakota"],
    onlineTestInfo: "Có. Minnesota cho phép các đơn vị giám sát bên thứ ba được phê duyệt tổ chức bài thi kiến thức Hạng D trực tuyến. Bạn cũng có thể thi tại trạm thi của DVS."
  },
  OR: {
    retakeWaitTime: "1 ngày",
    retakeInfo: "Bạn có thể thi kiến thức trực tuyến hai lần trong bất kỳ khoảng thời gian 24 giờ nào. Sau bốn lần thi trực tuyến, bạn phải thi tại văn phòng DMV.",
    handbookUrl: "https://www.oregon.gov/odot/dmv/pages/driverid/manual.aspx",
    handbookName: "Oregon Driver Manual",
    notableRules: [
      "Người có giấy phép tập lái phải ghi nhận 50 giờ lái xe có giám sát (10 giờ vào ban đêm) và giữ giấy phép ít nhất 6 tháng.",
      "Người có bằng lái tạm thời dưới 18 tuổi không được chở hành khách dưới 20 tuổi trong 6 tháng đầu."
    ],
    neighboringSlugs: ["washington", "idaho", "nevada", "california"],
    onlineTestInfo: "Có. DMV Oregon cung cấp bài thi kiến thức trực tuyến trên máy tính để bàn hoặc máy tính xách tay có webcam. Người thi dưới 18 tuổi cần một người giám sát từ 21 tuổi trở lên."
  },
  PA: {
    retakeWaitTime: "1 ngày",
    retakeInfo: "Nếu rớt bài thi kiến thức của Pennsylvania, bạn có thể thi lại vào ngày làm việc tiếp theo.",
    handbookUrl: "https://www.dot.state.pa.us/Public/DVSPubsForms/BDL/BDL%20Manuals/Manuals/PA%20Drivers%20Manual%20By%20Chapter/English/PUB%2095.pdf",
    handbookName: "Pennsylvania Driver's Manual",
    notableRules: [
      "Người có giấy phép tập lái phải ghi nhận 65 giờ lái xe có giám sát (10 giờ vào ban đêm, 5 giờ trong thời tiết xấu).",
      "Người có bằng lái junior không được lái xe trong khoảng thời gian từ 11:00 tối đến 5:00 sáng."
    ],
    neighboringSlugs: ["new-york", "new-jersey", "delaware", "maryland", "ohio"],
    onlineTestInfo: "Không. Bài thi kiến thức của Pennsylvania được tổ chức tại các Trung tâm Cấp bằng Lái xe của PennDOT."
  },
  VA: {
    retakeWaitTime: "15 ngày",
    retakeInfo: "Nếu dưới 18 tuổi, bạn phải chờ đủ 15 ngày để thi lại. Nếu từ 18 tuổi trở lên, bạn có thể thi một lần mỗi ngày. Sau ba lần rớt, bạn phải hoàn thành phần lý thuyết của một khóa đào tạo lái xe.",
    handbookUrl: "https://www.dmv.virginia.gov/drivers/manuals.asp",
    handbookName: "Virginia Driver's Manual",
    notableRules: [
      "Virginia yêu cầu người có giấy phép tập lái giữ giấy phép ít nhất 9 tháng trước khi tham gia bài thi thực hành lái xe.",
      "Virginia yêu cầu 45 giờ lái xe có giám sát (15 giờ vào ban đêm).",
      "Giấy phép tập lái của Virginia có thể được cấp khi 15 tuổi 6 tháng, và bài thi viết phải được vượt qua trước khi giấy phép được cấp."
    ],
    neighboringSlugs: ["maryland", "district-of-columbia", "west-virginia", "kentucky", "north-carolina"],
    onlineTestInfo: "Bài thi kiến thức của Virginia được thi trên máy tính tại trung tâm dịch vụ khách hàng của DMV hoặc trong lớp học tại trường trung học tham gia chương trình."
  },
  WA: {
    retakeWaitTime: "1 ngày",
    retakeInfo: "Nếu không đậu, có thể có thời gian chờ trước khi bạn được thi lại. Hãy hỏi địa điểm thi của bạn.",
    handbookUrl: "https://www.dol.wa.gov/driver-licenses-permits-ids/drivers-guide",
    handbookName: "Washington Driver Guide",
    notableRules: [
      "Washington yêu cầu bằng lái trung cấp (Intermediate Driver License, IDL) cho tất cả tài xế mới dưới 18 tuổi, với các hạn chế về hành khách và lái xe ban đêm.",
      "Người có giấy phép tập lái phải giữ giấy phép ít nhất 6 tháng và hoàn thành khóa đào tạo lái xe được phê duyệt.",
      "Washington yêu cầu tối thiểu 50 giờ lái xe có giám sát (10 giờ vào ban đêm)."
    ],
    neighboringSlugs: ["oregon", "idaho"],
    onlineTestInfo: "Hãy đặt lịch thi kiến thức của Washington tại một địa điểm đào tạo và sát hạch lái xe."
  }
};

export function getStateLandingInfoVi(stateCode: string): StateLandingInfo | undefined {
  return stateLandingDataVi[stateCode];
}
