import { useId, useState } from 'react';
import { compareSkills } from '../../shared/skill-gap';
import './skill-gap.css';

export function SkillGap() {
  const id = useId();
  const [required, setRequired] = useState('');
  const [owned, setOwned] = useState('');
  const result = compareSkills(required, owned);

  return (
    <section className="skill-gap" aria-labelledby={id + '-heading'}>
      <h3 id={id + '-heading'}>Đối chiếu kỹ năng</h3>
      <p>
        Nhập từng kỹ năng, cách nhau bằng dấu phẩy, chấm phẩy hoặc xuống dòng. Kết quả chỉ là đối
        chiếu từ khóa, không phải đánh giá khả năng trúng tuyển.
      </p>
      <label htmlFor={id + '-required'}>Kỹ năng JD yêu cầu</label>
      <textarea
        id={id + '-required'}
        value={required}
        maxLength={4000}
        rows={3}
        placeholder="Java, Spring Boot, SQL"
        onChange={(event) => setRequired(event.target.value)}
      />
      <label htmlFor={id + '-owned'}>Kỹ năng bạn đang có</label>
      <textarea
        id={id + '-owned'}
        value={owned}
        maxLength={4000}
        rows={3}
        placeholder="Java, SQL"
        onChange={(event) => setOwned(event.target.value)}
      />
      <div className="skill-gap-result" aria-live="polite">
        {result.percent === null ? (
          <p>Nhập kỹ năng JD để bắt đầu.</p>
        ) : (
          <>
            <strong>
              {result.matched.length}/{result.total} kỹ năng khớp ({result.percent}%)
            </strong>
            <progress max={100} value={result.percent} aria-label="Tỷ lệ kỹ năng khớp" />
            <p>Đã khớp: {result.matched.join(', ') || 'Chưa có'}</p>
            <p>Cần bổ sung: {result.missing.join(', ') || 'Không có trong danh sách này'}</p>
          </>
        )}
      </div>
      <small>Không gửi hoặc lưu nội dung; dữ liệu mất khi đóng chi tiết hồ sơ.</small>
      <button
        type="button"
        className="button secondary compact"
        onClick={() => {
          setRequired('');
          setOwned('');
        }}
      >
        Xóa nội dung đối chiếu
      </button>
    </section>
  );
}
