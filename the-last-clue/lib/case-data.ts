export type Suspect = {
  id: string; name: string; role: string; profile: string; tag: string;
};

export type Evidence = {
  id: string; title: string; category: string; description: string;
  location: string; strength: "Cao" | "Trung bình" | "Thấp";
};

export const caseFile = {
  id: "CASE001",
  title: "Đêm cuối cùng tại biệt thự An Phú",
  subtitle: "Hồ sơ điều tra số 001 · An Phú Holdings",
  date: "18.11.2026",
  location: "Biệt thự An Phú",
  victim: "Trần Đức Khải",
  brief: "Chủ tịch An Phú Holdings được phát hiện tử vong trong phòng làm việc. Ông đang chuẩn bị công bố các khoản thanh toán bất thường vào sáng hôm sau.",
  difficulty: "TRUNG BÌNH",
  players: "06–08 ĐIỀU TRA VIÊN",
  duration: "90 PHÚT"
};

export const suspects: Suspect[] = [
  { id: "S01", name: "Phạm Quốc Phúc", role: "Giám đốc tài chính", profile: "Có quyền truy cập hệ thống tài chính và mã khóa phòng làm việc. Có liên quan đến nhóm thanh toán bất thường.", tag: "ĐÁNG CHÚ Ý" },
  { id: "S02", name: "Trần Ngọc Hạnh", role: "Vợ nạn nhân", profile: "Có mâu thuẫn gia đình và biết rõ lịch sinh hoạt của ông Khải.", tag: "NGƯỜI LIÊN QUAN" },
  { id: "S03", name: "Trần Minh Duy", role: "Con trai nạn nhân", profile: "Từng tranh luận với cha về tiền bạc và tương lai công ty.", tag: "NGƯỜI LIÊN QUAN" },
  { id: "S04", name: "Lê Thu Lan", role: "Thư ký", profile: "Nắm lịch làm việc của nạn nhân và có cuộc gọi trong khung thời gian quan trọng.", tag: "NHÂN CHỨNG" },
  { id: "S05", name: "Nguyễn Văn Thành", role: "Trưởng bộ phận an ninh", profile: "Quản lý camera, nhật ký ra vào và an ninh biệt thự.", tag: "NHÂN CHỨNG" }
];

export const evidence: Evidence[] = [
  { id: "E01", title: "Hiện trường không có dấu hiệu cạy phá", category: "HIỆN TRƯỜNG", description: "Phòng làm việc không có dấu hiệu cửa bị phá hoặc khóa bị cưỡng ép.", location: "Phòng làm việc", strength: "Trung bình" },
  { id: "E02", title: "Khoảng tử vong sơ bộ", category: "PHÁP Y", description: "Ước tính thời điểm tử vong trong khoảng 21:25–21:40 ngày 18/11/2026.", location: "Phòng làm việc", strength: "Cao" },
  { id: "E03", title: "Vật trang trí bằng đồng được lau sạch", category: "VẬT CHỨNG", description: "Một vật trang trí bằng đồng trong phòng có dấu hiệu vừa được lau; cần đối chiếu kết quả giám định.", location: "Phòng làm việc", strength: "Trung bình" },
  { id: "E04", title: "Nhật ký khóa điện tử", category: "DỮ LIỆU ĐIỆN TỬ", description: "Hệ thống ghi nhận mã cá nhân mở cửa phòng làm việc lúc 21:27 và đóng lúc 21:39.", location: "Phòng làm việc", strength: "Cao" },
  { id: "E05", title: "Dấu giày ướt ở hành lang", category: "DẤU VẾT", description: "Có dấu giày ướt gần phòng làm việc; chưa đủ đặc điểm để nhận dạng cá nhân.", location: "Hành lang", strength: "Thấp" },
  { id: "E06", title: "Thiếu hồ sơ đối chiếu công nợ", category: "TÀI LIỆU", description: "Tập hồ sơ đối chiếu công nợ bản gốc không còn tại vị trí lưu trữ thường lệ.", location: "Phòng làm việc", strength: "Trung bình" },
  { id: "E07", title: "Mã cá nhân của Phúc được sử dụng", category: "DỮ LIỆU ĐIỆN TỬ", description: "Mã được cấp cho Phúc được ghi nhận mở cửa lúc 21:27 và đóng cửa lúc 21:39. Nhật ký chứng minh mã được dùng, chưa tự nó chứng minh người trực tiếp nhập mã.", location: "Khu vực kiểm soát ra vào", strength: "Cao" },
  { id: "E08", title: "Xe của Phúc rời biệt thự", category: "CAMERA", description: "Camera cổng ghi nhận xe đăng ký sử dụng bởi Phúc rời khuôn viên lúc 21:52.", location: "Cổng biệt thự", strength: "Trung bình" },
  { id: "E09", title: "Tài liệu được in lúc 21:18", category: "MÁY IN", description: "Máy in tại phòng tài chính ghi nhận một lệnh in tài liệu liên quan đối chiếu công nợ lúc 21:18.", location: "Phòng tài chính", strength: "Trung bình" },
  { id: "E10", title: "Tin nhắn yêu cầu mang bản gốc", category: "TIN NHẮN", description: "Lúc 20:51, nạn nhân nhắn Phúc yêu cầu mang bản gốc hồ sơ đối chiếu công nợ đến phòng làm việc.", location: "Khu vực kiểm soát ra vào", strength: "Cao" },
  { id: "E11", title: "Thời lượng cuộc gọi của Lan", category: "DỮ LIỆU LIÊN LẠC", description: "Cuộc gọi của Lan diễn ra từ 21:22 đến 21:34, không phải đến 21:40 như lời khai ban đầu.", location: "Khu vực liên lạc", strength: "Trung bình" },
  { id: "E12", title: "Xe vẫn còn trong khuôn viên", category: "CAMERA", description: "Camera ghi nhận xe của Phúc vẫn ở trong khuôn viên lúc 21:35.", location: "Cổng biệt thự", strength: "Trung bình" },
  { id: "E13", title: "Các khoản thanh toán bất thường", category: "TÀI CHÍNH", description: "Một nhóm khoản thanh toán có dấu hiệu bất thường, cần đối chiếu hồ sơ phê duyệt và bên thụ hưởng.", location: "Phòng tài chính", strength: "Cao" },
  { id: "E14", title: "Tài khoản quản trị của Phúc phê duyệt", category: "TÀI CHÍNH", description: "Các giao dịch nêu tại E13 được phê duyệt qua tài khoản quản trị được cấp cho Phúc; cần đối chiếu nhật ký xác thực.", location: "Phòng tài chính", strength: "Cao" },
  { id: "E15", title: "Mối liên hệ tài chính với nhà cung cấp", category: "TÀI CHÍNH", description: "Có dấu vết liên hệ tài chính giữa người đại diện nhà cung cấp và Phúc; tài liệu chi tiết nằm trong hồ sơ điều tra.", location: "Phòng tài chính", strength: "Trung bình" },
  { id: "E16", title: "Kết quả giám định vật trang trí", category: "PHÁP Y", description: "Có dấu vết sinh học phù hợp với nạn nhân trên vật trang trí; kết quả này hỗ trợ liên hệ vật chứng với hiện trường nhưng không xác định người cầm vật.", location: "Phòng giám định", strength: "Trung bình" },
  { id: "E17", title: "Đối chiếu dấu giày", category: "DẤU VẾT", description: "Dấu giày tương thích về cỡ và kiểu đế với một đôi giày của Phúc; chưa phải dấu vết cá biệt hóa người mang.", location: "Phòng giám định", strength: "Thấp" },
  { id: "E18", title: "Tình trạng quản lý mã truy cập", category: "AN NINH", description: "Hồ sơ quản lý không ghi nhận mã của Phúc bị báo mất hoặc có yêu cầu chia sẻ; cần kiểm tra thêm khả năng người khác biết mã.", location: "Khu vực kiểm soát ra vào", strength: "Trung bình" }
];

export const testimonies = [
  { id: "T01", speaker: "Trần Ngọc Hạnh", statement: "Tôi ở khu vực phòng khách trong phần lớn buổi tối; giữa tôi và ông Khải có tranh cãi trước đó." },
  { id: "T02", speaker: "Trần Minh Duy", statement: "Tôi có tranh luận với cha về tiền bạc nhưng nói rằng đã rời khỏi khu vực phòng làm việc trước 21:00." },
  { id: "T03", speaker: "Lê Thu Lan", statement: "Tôi gọi cho ông Khải và sau đó nói chuyện với người khác; tôi nhớ cuộc gọi kết thúc khoảng 21:40." },
  { id: "T04", speaker: "Nguyễn Văn Thành", statement: "Tôi phụ trách an ninh; hệ thống khóa ghi nhận mã cá nhân của Phúc được sử dụng trong khung giờ quan trọng." },
  { id: "T05", speaker: "Phạm Quốc Phúc", statement: "Tôi rời biệt thự lúc khoảng 21:00 và không vào phòng làm việc tối hôm đó." },
  { id: "T06", speaker: "Trần Ngọc Hạnh", statement: "Ông Khải gần đây lo lắng về một số khoản chi của công ty và thường giữ hồ sơ riêng." },
  { id: "T07", speaker: "Trần Minh Duy", statement: "Tôi biết cha và Phúc có bất đồng về báo cáo tài chính." },
  { id: "T08", speaker: "Lê Thu Lan", statement: "Ông Khải yêu cầu chuẩn bị hồ sơ đối chiếu công nợ cho cuộc họp sáng hôm sau." },
  { id: "T09", speaker: "Nguyễn Văn Thành", statement: "Camera cổng và nhật ký xe có thể giúp xác định thời điểm phương tiện rời khuôn viên." },
  { id: "T10", speaker: "Phạm Quốc Phúc", statement: "Tôi có quyền sử dụng tài khoản quản trị tài chính, nhưng cho rằng các khoản thanh toán đã được phê duyệt đúng quy trình." }
];

export const locations = [
  "Phòng làm việc", "Hành lang", "Khu vực kiểm soát ra vào", "Cổng biệt thự",
  "Phòng tài chính", "Khu vực liên lạc", "Phòng giám định"
];

export const actions = [
  "Khám nghiệm hiện trường", "Đối chiếu nhật ký", "Thẩm vấn nghi phạm", "Đối chất",
  "Kiểm tra tài chính", "Kiểm tra camera", "Giám định vật chứng", "Truy xuất liên lạc",
  "Yêu cầu bổ sung hồ sơ", "Bảo lưu chứng cứ", "Phản biện", "Tổng hợp giả thuyết"
];

// Đáp án được giữ ở server, không export sang client.
