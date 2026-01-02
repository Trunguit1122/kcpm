# LingoLab Frontend Mock

🧪 **Phiên bản Mock để test Frontend** - Không cần kết nối API backend!

## Mô tả

Đây là bản sao của LingoLab Frontend nhưng sử dụng **100% mock data**. Bạn có thể test toàn bộ giao diện, luồng điều hướng, và UI mà không cần:
- Chạy backend server
- Cấu hình database
- Kết nối API thực

## Quick Start

```bash
# Cài đặt dependencies
npm install

# Chạy development server (port 3001)
npm run dev
```

Truy cập: **http://localhost:3001**

## Tài khoản Mock

### Đăng nhập nhanh (Quick Login)
Trên trang đăng nhập có nút **"Đăng nhập nhanh"** để vào ngay với vai trò:
- 👨‍🏫 **Teacher** - Xem dashboard giáo viên
- 👨‍🎓 **Student** - Xem dashboard học sinh

### Đăng nhập với form
Bạn cũng có thể dùng các tài khoản mock:

| Role | Email | Password |
|------|-------|----------|
| Teacher | teacher@lingolab.com | Password123! |
| Teacher | teacher2@lingolab.com | Password123! |
| Student | student1@lingolab.com | Password123! |
| Student | student2@lingolab.com | Password123! |
| Student | student3@lingolab.com | Password123! |
| Student | student4@lingolab.com | Password123! |
| Student | student5@lingolab.com | Password123! |

## Mock Data

Tất cả dữ liệu được định nghĩa trong `src/data/mockData.ts`:

- **Users**: 2 teachers, 5 students
- **Classes**: 3 lớp học với học sinh đã enroll
- **Topics**: 8 chủ đề (Education, Environment, Technology, etc.)
- **Prompts**: 8 đề bài (Speaking & Writing, các mức độ khó)
- **Attempts**: 7 bài làm với các trạng thái khác nhau
- **Scores**: 5 điểm với feedback chi tiết
- **Feedback**: 7 phản hồi (AI và giáo viên)

## Cấu trúc dự án

```
src/
├── data/
│   └── mockData.ts         # Tất cả mock data
├── services/
│   └── mock/               # Mock API services
│       ├── auth.ts
│       ├── classes.ts
│       ├── practice.ts
│       ├── attempts.ts
│       ├── scores.ts
│       ├── feedback.ts
│       ├── teacher.ts
│       ├── users.ts
│       ├── topics.ts
│       ├── prompts.ts
│       ├── learnerProfiles.ts
│       ├── scoring.ts
│       ├── scoringJobs.ts
│       ├── upload.ts
│       ├── attemptMedia.ts
│       └── index.ts
├── components/             # UI Components (giống bản gốc)
├── pages/                  # Pages (giống bản gốc)
├── stores/                 # State management (mock version)
├── types/                  # TypeScript types
├── constants/              # Constants & messages
└── ...
```

## Khác biệt với bản gốc

| Tính năng | Bản gốc | Bản Mock |
|-----------|---------|----------|
| API Connection | Real Backend | Mock Services |
| Port | 3000 | 3001 |
| Auth | JWT Token | Mock Token |
| Data Persistence | Database | Session only |
| Quick Login | ❌ | ✅ |
| Network Delay | Real | Simulated (300-1000ms) |

## Tính năng Mock

### ✅ Hoạt động đầy đủ
- Đăng nhập/Đăng xuất
- Điều hướng giữa các trang
- Xem danh sách lớp, học sinh
- Xem bài tập, đề bài
- Xem điểm và feedback
- Thay đổi ngôn ngữ UI
- Form validation

### ⚠️ Giới hạn
- Dữ liệu sẽ reset khi reload trang
- Upload file chỉ tạo URL tạm (blob)
- Audio/Video playback cần file thật

## So sánh Port

| Service | Port |
|---------|------|
| LingoLab-FE (gốc) | 3000 |
| LingoLab-FE-Mock | 3001 |
| Backend API | 3000/api |

## Scripts

```bash
npm run dev       # Chạy dev server (port 3001)
npm run build     # Build production
npm run preview   # Preview production build
npm run lint      # Lint code
```

## Lưu ý

- Đây là môi trường **chỉ dành cho testing UI**
- Không sử dụng cho production
- Data thay đổi sẽ mất khi reload
- Một số tính năng phức tạp có thể chưa mock đầy đủ

---

Happy Testing! 🚀
