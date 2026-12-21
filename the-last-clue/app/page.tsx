 "use client";

import { useMemo, useState } from "react";
import { actions, caseFile, evidence, locations, suspects, testimonies } from "@/lib/case-data";

type Tab = "overview" | "evidence" | "suspects" | "testimonies" | "verdict";

export default function Home() {
  const [tab, setTab] = useState<Tab>("overview");
  const [roomCode, setRoomCode] = useState("");
  const [playerName, setPlayerName] = useState("");
  const [activeRoom, setActiveRoom] = useState("");
  const [notice, setNotice] = useState("");
  const [opened, setOpened] = useState<string[]>(["E01", "E02"]);
  const [selectedEvidence, setSelectedEvidence] = useState<string>("E01");
  const [selectedSuspect, setSelectedSuspect] = useState("");
  const [motive, setMotive] = useState("");
  const [timeline, setTimeline] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(false);

  const selectedCard = evidence.find(e => e.id === selectedEvidence) || evidence[0];
  const visibleEvidence = useMemo(() => evidence.filter(e =>
    `${e.id} ${e.title} ${e.category} ${e.location}`.toLowerCase().includes(search.toLowerCase())
  ), [search]);

  async function createRoom() {
    setBusy(true); setNotice("");
    try {
      const res = await fetch("/api/rooms", { method: "POST" });
      const data = await res.json();
      setActiveRoom(data.roomCode);
      setRoomCode(data.roomCode);
      setNotice("Phòng demo đã được tạo. Gửi mã này cho các điều tra viên.");
    } catch { setNotice("Không thể tạo phòng lúc này."); }
    finally { setBusy(false); }
  }

  async function joinRoom() {
    setBusy(true); setNotice("");
    try {
      const res = await fetch(`/api/rooms/${roomCode}/join`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: playerName })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Không thể tham gia phòng.");
      setActiveRoom(data.roomCode);
      setNotice(`Chào mừng ${data.playerName}. Bạn đã vào phòng ${data.roomCode}.`);
    } catch (e) { setNotice(e instanceof Error ? e.message : "Có lỗi xảy ra."); }
    finally { setBusy(false); }
  }

  function openEvidence(id: string) {
    setOpened(prev => prev.includes(id) ? prev : [...prev, id]);
    setSelectedEvidence(id);
  }

  async function submitVerdict() {
    setBusy(true); setNotice("");
    try {
      const res = await fetch(`/api/rooms/${activeRoom || "DEMO01"}/verdict`, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ suspectId: selectedSuspect, motive, timeline })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Không thể nộp kết luận.");
      setSubmitted(true);
      setNotice("Đã ghi nhận phiếu kết luận demo. Đáp án chưa được công bố.");
    } catch (e) { setNotice(e instanceof Error ? e.message : "Có lỗi xảy ra."); }
    finally { setBusy(false); }
  }

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: "overview", label: "Hồ sơ vụ án", icon: "01" },
    { id: "evidence", label: "Chứng cứ", icon: "02" },
    { id: "suspects", label: "Nghi phạm", icon: "03" },
    { id: "testimonies", label: "Lời khai", icon: "04" },
    { id: "verdict", label: "Kết luận", icon: "05" }
  ];

  return (
    <main className="site-shell">
      <div className="topline">
        <div className="brand"><span className="brand-mark">LC</span><span>THE LAST CLUE<small>ARCHIVE OF UNSOLVED CASES</small></span></div>
        <div className="top-meta"><span className="live-dot" /> HỆ THỐNG HỒ SƠ <b>●</b> BẢN THỬ NGHIỆM 0.1</div>
      </div>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span>HỒ SƠ MẬT</span><i>•</i> PHÒNG ĐIỀU TRA SỐ 001</div>
          <h1>The Last<br/><em>Clue.</em></h1>
          <p className="hero-desc">Mỗi lời khai đều có một kẽ hở.<br/>Mỗi chứng cứ đều dẫn đến một câu hỏi.</p>
          <div className="hero-actions">
            <button className="btn btn-red" onClick={createRoom} disabled={busy}>{busy ? "ĐANG TẠO..." : "＋ TẠO PHÒNG ĐIỀU TRA"}</button>
            <div className="room-entry"><input aria-label="Mã phòng" placeholder="NHẬP MÃ PHÒNG" value={roomCode} onChange={e=>setRoomCode(e.target.value.toUpperCase())}/><button className="btn btn-outline" onClick={joinRoom} disabled={busy || !roomCode || !playerName}>THAM GIA</button></div>
          </div>
          <div className="join-row"><input placeholder="Tên điều tra viên của bạn" value={playerName} onChange={e=>setPlayerName(e.target.value)} aria-label="Tên điều tra viên"/></div>
          {activeRoom && <div className="room-chip">MÃ PHÒNG CỦA BẠN <strong>{activeRoom}</strong><button onClick={()=>navigator.clipboard?.writeText(activeRoom)}>SAO CHÉP</button></div>}
          {notice && <div className="notice">{notice}</div>}
        </div>
        <div className="hero-stamp"><div className="stamp-ring">CLASSIFIED<br/><strong>CASE FILE</strong><br/>AN PHU • 001</div><span>EST. 2026</span></div>
      </section>

      <section className="case-strip">
        <div><small>MÃ HỒ SƠ</small><strong>CASE / 001</strong></div>
        <div><small>ĐỘ KHÓ</small><strong>{caseFile.difficulty}</strong></div>
        <div><small>SỐ NGƯỜI CHƠI</small><strong>{caseFile.players}</strong></div>
        <div><small>THỜI LƯỢNG</small><strong>{caseFile.duration}</strong></div>
        <div className="strip-status"><span className="status-dot"/> ĐANG MỞ ĐIỀU TRA</div>
      </section>

      <div className="workspace">
        <aside className="sidebar">
          <div className="side-label">MỤC LỤC HỒ SƠ</div>
          {tabs.map(t=><button key={t.id} className={`nav-item ${tab===t.id?"active":""}`} onClick={()=>setTab(t.id)}><span>{t.icon}</span>{t.label}{tab===t.id&&<b>›</b>}</button>)}
          <div className="side-rule"/>
          <div className="side-label">ĐỊA ĐIỂM ĐIỀU TRA</div>
          {locations.map((l,i)=><button key={l} className="location-link" onClick={()=>{setTab("evidence");setSearch(l);}}><span>⌖</span>{l}</button>)}
          <div className="sidebar-note"><b>GHI CHÚ ĐIỀU TRA</b><p>Không kết luận chỉ từ một chứng cứ đơn lẻ. Hãy đối chiếu lời khai, thời gian và dấu vết.</p></div>
        </aside>

        <section className="main-panel">
          {tab==="overview" && <div className="panel-content">
            <div className="section-kicker">HỒ SƠ VỤ ÁN <span>•</span> {caseFile.date}</div>
            <div className="panel-heading"><div><h2>{caseFile.title}</h2><p>{caseFile.subtitle}</p></div><span className="file-number">001<br/><small>AP</small></span></div>
            <div className="case-photo"><div className="photo-overlay"><span>HIỆN TRƯỜNG / 01</span><b>BIỆT THỰ AN PHÚ</b><small>TP. HỒ CHÍ MINH · 18.11.2026</small></div><div className="photo-grid"/></div>
            <div className="facts-grid">
              <div className="fact"><small>NẠN NHÂN</small><strong>{caseFile.victim}</strong><span>52 tuổi · Chủ tịch An Phú Holdings</span></div>
              <div className="fact"><small>ĐỊA ĐIỂM</small><strong>{caseFile.location}</strong><span>Phòng làm việc tầng hai</span></div>
            </div>
            <div className="narrative"><h3>01 / TÓM TẮT SỰ VIỆC</h3><p>{caseFile.brief}</p><p>Điều tra viên được yêu cầu xác định ai đã gây án, động cơ, khoảng thời gian và chuỗi hành động. Mọi kết luận cần được hỗ trợ bởi nhiều nguồn chứng cứ độc lập.</p></div>
            <div className="notice-box"><b>CHỈ THỊ CỦA TRƯỞNG BAN ĐIỀU TRA</b><p>Hồ sơ đang ở trạng thái mở. Không chia sẻ kết luận khi chưa hoàn tất đối chiếu. Mỗi người chơi phải tự nộp phiếu kết luận trước khi công bố đáp án.</p></div>
          </div>}

          {tab==="evidence" && <div className="panel-content">
            <div className="section-kicker">TÀI LIỆU VẬT CHỨNG <span>•</span> 18 MỤC</div>
            <div className="panel-heading"><div><h2>Danh mục chứng cứ</h2><p>Các tài liệu đã được lập biên bản trong quá trình điều tra.</p></div><span className="count-badge">{opened.length.toString().padStart(2,"0")}<small>ĐÃ MỞ</small></span></div>
            <input className="search-input" placeholder="⌕  Tìm mã, tên chứng cứ hoặc địa điểm..." value={search} onChange={e=>setSearch(e.target.value)}/>
            <div className="evidence-layout"><div className="evidence-list">{visibleEvidence.map(e=><button key={e.id} className={`evidence-row ${selectedEvidence===e.id?"selected":""}`} onClick={()=>openEvidence(e.id)}><span className="evi-id">{e.id}</span><span className="evi-main"><b>{e.title}</b><small>{e.category} · {e.location}</small></span><span className="evi-lock">{opened.includes(e.id)?"ĐÃ MỞ":"MỞ"}</span></button>)}</div>
              <div className="evidence-detail"><div className="detail-top"><span>{selectedCard.id}</span><small>BIÊN BẢN VẬT CHỨNG</small></div><div className="paper-icon">✦</div><div className="detail-category">{selectedCard.category}</div><h3>{selectedCard.title}</h3><p>{opened.includes(selectedCard.id)?selectedCard.description:"Tài liệu này chưa được mở trong phiên điều tra demo. Chọn “Mở tài liệu” để xem nội dung."}</p><div className="detail-meta"><span>ĐỊA ĐIỂM</span><b>{selectedCard.location}</b><span>MỨC ĐỘ</span><b>{selectedCard.strength}</b></div><button className="btn btn-red full" onClick={()=>openEvidence(selectedCard.id)}>{opened.includes(selectedCard.id)?"ĐÃ GHI NHẬN":"MỞ TÀI LIỆU"}</button></div>
            </div>
          </div>}

          {tab==="suspects" && <div className="panel-content">
            <div className="section-kicker">HỒ SƠ CÁ NHÂN <span>•</span> 05 ĐỐI TƯỢNG</div><div className="panel-heading"><div><h2>Danh sách nghi phạm</h2><p>Thông tin nhân thân và mối liên hệ với nạn nhân.</p></div></div>
            <div className="suspect-grid">{suspects.map((s,i)=><article className="suspect-card" key={s.id}><div className="suspect-top"><span>{s.id}</span><small>{s.tag}</small></div><div className="portrait">{s.name.split(" ").map(x=>x[0]).slice(-2).join("")}</div><h3>{s.name}</h3><div className="suspect-role">{s.role}</div><p>{s.profile}</p><div className="suspect-foot">HỒ SƠ NHÂN SỰ / 0{i+1}</div></article>)}</div>
          </div>}

          {tab==="testimonies" && <div className="panel-content">
            <div className="section-kicker">BIÊN BẢN LẤY LỜI KHAI <span>•</span> 10 BẢN</div><div className="panel-heading"><div><h2>Lời khai nhân chứng</h2><p>Đối chiếu phát ngôn với chứng cứ khách quan.</p></div></div>
            <div className="testimony-list">{testimonies.map(t=><article className="testimony" key={t.id}><div className="testimony-id">{t.id}</div><div><small>NGƯỜI KHAI</small><h3>{t.speaker}</h3><p>“{t.statement}”</p></div><span className="quote-mark">“</span></article>)}</div>
          </div>}

          {tab==="verdict" && <div className="panel-content">
            <div className="section-kicker">BIÊN BẢN KẾT LUẬN <span>•</span> NỘP TRƯỚC KHI MỞ ĐÁP ÁN</div><div className="panel-heading"><div><h2>Phiếu kết luận điều tra</h2><p>Hãy trình bày giả thuyết dựa trên chuỗi chứng cứ đã thu thập.</p></div><span className="file-number">V / 01</span></div>
            {submitted ? <div className="success-paper"><div className="paper-icon">✓</div><h3>ĐÃ TIẾP NHẬN PHIẾU</h3><p>Phiếu kết luận demo đã được ghi nhận. Đáp án chính thức sẽ chỉ được mở khi quản trị viên kết thúc ván.</p></div> : <div className="verdict-form"><label>NGHI PHẠM BỊ ĐỀ NGHỊ TRUY TỐ<select value={selectedSuspect} onChange={e=>setSelectedSuspect(e.target.value)}><option value="">— Chọn một nghi phạm —</option>{suspects.map(s=><option key={s.id} value={s.id}>{s.name} — {s.role}</option>)}</select></label><label>ĐỘNG CƠ THEO NHẬN ĐỊNH CỦA BẠN<textarea value={motive} onChange={e=>setMotive(e.target.value)} placeholder="Trình bày động cơ và lợi ích mà nghi phạm muốn che giấu..."/></label><label>DIỄN BIẾN / KHUNG THỜI GIAN<textarea value={timeline} onChange={e=>setTimeline(e.target.value)} placeholder="Sắp xếp các sự kiện theo trình tự thời gian..."/></label><button className="btn btn-red" disabled={busy||!selectedSuspect} onClick={submitVerdict}>{busy?"ĐANG GỬI...":"NỘP PHIẾU KẾT LUẬN  →"}</button></div>}
          </div>}
        </section>
      </div>

      <footer><div className="brand"><span className="brand-mark">LC</span><span>THE LAST CLUE<small>EVERY DETAIL MATTERS.</small></span></div><p>HỆ THỐNG TRÒ CHƠI ĐIỀU TRA · CASE 001 · BẢN THỬ NGHIỆM</p><span>© 2026 THE LAST CLUE</span></footer>
    </main>
  );
}
