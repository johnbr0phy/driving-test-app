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
    retakeInfo: "Thanh thiếu niên có ba lần thi để đậu trong vòng 12 tháng.",
    handbookUrl: "https://azdot.gov/mvd/services/driver-services/tests-manuals-and-driving-schools/manuals",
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
      "Người có bằng lái tạm thời dưới 18 tuổi không được chở hành khách dưới 20 tuổi trong 12 tháng đầu, trừ khi có tài xế từ 25 tuổi trở lên đi cùng."
    ],
    neighboringSlugs: ["oregon", "nevada", "arizona"],
    onlineTestInfo: ""
  },
  GA: {
    passRule: "Bài thi gồm hai phần, Biển báo và Luật giao thông, mỗi phần 20 câu. Bạn phải trả lời đúng 15 trong 20 câu ở mỗi phần.",
    retakeWaitTime: "1 ngày",
    retakeInfo: "Bạn phải chờ ít nhất một ngày để thi lại, và ít nhất 7 ngày sau lần rớt thứ hai trở đi. Bạn trả lệ phí mỗi lần thi.",
    handbookUrl: "https://dds.georgia.gov/drivers-manual",
    handbookName: "Georgia DDS Driver's Manual",
    notableRules: [
      "Luật Joshua của Georgia yêu cầu tài xế dưới 18 tuổi hoàn thành 40 giờ lái xe có giám sát (6 giờ vào ban đêm).",
      "Trong 6 tháng đầu, người lái xe dưới 18 tuổi chỉ được chở người thân trực hệ; trong 6 tháng tiếp theo, chỉ được chở một hành khách dưới 21 tuổi không phải người thân; sau đó, chỉ được chở ba người."
    ],
    neighboringSlugs: ["florida", "alabama", "tennessee", "north-carolina", "south-carolina"],
    onlineTestInfo: "Bài thi kiến thức được tổ chức không cần hẹn trước tại mọi Trung tâm Dịch vụ Khách hàng của DDS."
  },
  MA: {
    retakeWaitTime: "1 ngày",
    retakeInfo: "",
    handbookUrl: "https://www.mass.gov/lists/drivers-manuals",
    handbookName: "Massachusetts Driver's Manual",
    notableRules: [
      "Tài xế dưới 18 tuổi có Bằng lái Junior (Junior Operator License, JOL) với các hạn chế về hành khách và lái xe ban đêm.",
      "Người có JOL không được lái xe từ 12:30 sáng đến 5:00 sáng nếu không có cha mẹ hoặc người giám hộ và không được chở hành khách dưới 18 tuổi (trừ người thân trực hệ) trong 6 tháng đầu."
    ],
    neighboringSlugs: ["connecticut", "rhode-island", "new-hampshire", "new-york", "vermont"],
    onlineTestInfo: "Có. Bạn có thể thi lấy giấy phép tập lái trực tuyến hoặc tại Trung tâm Dịch vụ RMV. Bài thi trực tuyến cần máy tính có camera, không dùng điện thoại hay máy tính bảng."
  },
  MD: {
    retakeWaitTime: "1 ngày",
    retakeInfo: "Nếu rớt bài thi kiến thức của Maryland lần đầu, bạn có thể thi lại vào ngày làm việc tiếp theo nếu còn lịch hẹn. Sau hai lần rớt trở lên, bạn phải chờ ít nhất bảy ngày theo lịch.",
    handbookUrl: "https://mva.maryland.gov/licenses-ids/driver-education-safety/maryland-drivers-manuals",
    handbookName: "Maryland Driver's Manual",
    notableRules: [
      "Maryland yêu cầu 60 giờ lái xe có giám sát (10 giờ vào ban đêm) trước khi tham gia bài thi thực hành lái xe.",
      "Bài thi kiến thức của Maryland hiện có câu hỏi về an toàn khi lái xe gần xe máy."
    ],
    neighboringSlugs: ["delaware", "pennsylvania", "virginia", "west-virginia", "district-of-columbia"],
    onlineTestInfo: "Không. Bài thi kiến thức của Maryland được thi tại văn phòng MVA."
  },
  MN: {
    retakeWaitTime: "1 ngày",
    retakeInfo: "Bạn được thi viết một lần mỗi ngày. Sau hai lần rớt liên tiếp, lần thi thứ ba và mỗi lần sau đó phải trả lệ phí $10.",
    handbookUrl: "https://dps.mn.gov/divisions/dvs/license-and-id/class-d-regular-dl/class-d-dl-forms-documents-and-manuals",
    handbookName: "Minnesota Driver's Manual",
    notableRules: [
      "Minnesota cấm mọi hình thức sử dụng điện thoại di động (cầm tay và rảnh tay) đối với tài xế dưới 18 tuổi.",
      "Người có bằng lái tạm thời dưới 18 tuổi không được lái xe trong khoảng thời gian từ nửa đêm đến 5:00 sáng trong 6 tháng đầu.",
      "Minnesota yêu cầu người có giấy phép tập lái dưới 18 tuổi giữ giấy phép ít nhất 6 tháng và hoàn thành 50 giờ lái xe có giám sát (40 giờ nếu cha mẹ tham gia lớp dành cho phụ huynh), trong đó 15 giờ vào ban đêm.",
      "Từ ngày 1 tháng 1 năm 2027, luật Minnesota yêu cầu bài thi kiến thức phải có nội dung về an toàn tại khu vực thi công đường."
    ],
    neighboringSlugs: ["wisconsin", "iowa", "south-dakota", "north-dakota"],
    onlineTestInfo: "Một phần. Các đơn vị giám thị bên thứ ba được phê duyệt tổ chức bài thi kiến thức hạng D tại địa điểm của họ, và các trạm thi của DVS cũng vậy. Bài thi không làm tại nhà."
  },
  OR: {
    retakeWaitTime: "1 ngày",
    retakeInfo: "Bạn có thể thi kiến thức trực tuyến hai lần trong bất kỳ khoảng thời gian 24 giờ nào. Sau bốn lần thi trực tuyến, bạn phải thi tại văn phòng DMV.",
    handbookUrl: "https://www.oregon.gov/odot/DMV/pages/form/manuals.aspx",
    handbookName: "Oregon Driver Manual",
    notableRules: [
      "Người có giấy phép tập lái dưới 18 tuổi phải ghi nhận 100 giờ lái xe có giám sát, hoặc 50 giờ nếu học khóa đào tạo lái xe được phê duyệt, và giữ giấy phép ít nhất 6 tháng.",
      "Người có bằng lái tạm thời dưới 18 tuổi không được chở hành khách dưới 20 tuổi không phải người thân trực hệ trong 6 tháng đầu."
    ],
    neighboringSlugs: ["washington", "idaho", "nevada", "california"],
    onlineTestInfo: "Có. DMV Oregon cung cấp bài thi kiến thức trực tuyến trên máy tính để bàn hoặc máy tính xách tay có webcam. Người thi dưới 18 tuổi cần một người giám sát từ 21 tuổi trở lên."
  },
  PA: {
    retakeWaitTime: "1 ngày",
    retakeInfo: "Nếu rớt bài thi kiến thức của Pennsylvania, bạn có thể thi lại vào ngày làm việc tiếp theo.",
    handbookUrl: "https://www.pa.gov/agencies/dmv/driver-services/pennsylvania-drivers-manual",
    handbookName: "Pennsylvania Driver's Manual",
    notableRules: [
      "Người có giấy phép tập lái phải ghi nhận 65 giờ lái xe có giám sát (10 giờ vào ban đêm, 5 giờ trong thời tiết xấu).",
      "Người có bằng lái junior không được lái xe trong khoảng thời gian từ 11:00 tối đến 5:00 sáng."
    ],
    neighboringSlugs: ["new-york", "new-jersey", "delaware", "maryland", "ohio"],
    onlineTestInfo: "Không. Bài thi kiến thức của Pennsylvania được tổ chức tại các Trung tâm Cấp bằng Lái xe của PennDOT."
  },
  VA: {
    passRule: "Bài thi có hai phần: bạn phải trả lời đúng cả 10 câu hỏi về biển báo, sau đó đúng 24 trong 30 câu hỏi kiến thức chung.",
    retakeWaitTime: "15 ngày",
    retakeInfo: "Nếu dưới 18 tuổi, bạn phải chờ đủ 15 ngày để thi lại. Nếu từ 18 tuổi trở lên, bạn có thể thi một lần mỗi ngày. Sau ba lần rớt, bạn phải hoàn thành phần lý thuyết của một khóa đào tạo lái xe.",
    handbookUrl: "https://www.dmv.virginia.gov/licenses-ids/exams/manual",
    handbookName: "Virginia Driver's Manual",
    notableRules: [
      "Virginia yêu cầu người có giấy phép tập lái dưới 18 tuổi giữ giấy phép ít nhất 9 tháng trước khi được cấp bằng lái xe.",
      "Virginia yêu cầu 45 giờ lái xe có giám sát (15 giờ vào ban đêm).",
      "Giấy phép tập lái của Virginia có thể được cấp khi 15 tuổi 6 tháng, và bài thi viết phải được vượt qua trước khi giấy phép được cấp."
    ],
    neighboringSlugs: ["maryland", "district-of-columbia", "west-virginia", "kentucky", "north-carolina"],
    onlineTestInfo: "Bài thi kiến thức của Virginia được thi trên máy tính tại trung tâm dịch vụ khách hàng của DMV hoặc trong lớp học tại trường trung học tham gia chương trình."
  },
  WA: {
    retakeWaitTime: "4 giờ",
    retakeInfo: "Nếu không đậu bài thi kiến thức của Washington, hãy chờ ít nhất 4 giờ trước lần thi thứ hai. Từ lần thi thứ ba, bạn có thể thi mỗi ngày một lần.",
    handbookUrl: "https://dol.wa.gov/driver-licenses-and-permits/driver-training-and-testing/driver-guides",
    handbookName: "Washington Driver Guide",
    notableRules: [
      "Washington yêu cầu bằng lái trung cấp (Intermediate Driver License, IDL) cho tất cả tài xế mới dưới 18 tuổi, với các hạn chế về hành khách và lái xe ban đêm.",
      "Người có giấy phép tập lái phải giữ giấy phép ít nhất 6 tháng và hoàn thành khóa đào tạo lái xe được phê duyệt.",
      "Washington yêu cầu tối thiểu 50 giờ lái xe có giám sát (10 giờ vào ban đêm).",
      "Từ ngày 1 tháng 11 năm 2026, người dưới 25 tuổi xin bằng lái Washington lần đầu phải đậu một khóa học trực tuyến miễn phí về an toàn tại khu vực thi công và khi gặp lực lượng ứng cứu khẩn cấp thì mới được cấp bằng.",
      "Từ ngày 1 tháng 1 năm 2027, người 18 tuổi xin bằng lái Washington lần đầu phải hoàn thành khóa học lái xe. Quy định này mở rộng thêm một độ tuổi mỗi năm cho đến khi áp dụng cho mọi người dưới 22 tuổi vào năm 2030."
    ],
    neighboringSlugs: ["oregon", "idaho"],
    onlineTestInfo: "Hãy đặt lịch thi kiến thức của Washington tại một địa điểm đào tạo và sát hạch lái xe."
  }
};

export function getStateLandingInfoVi(stateCode: string): StateLandingInfo | undefined {
  return stateLandingDataVi[stateCode];
}
