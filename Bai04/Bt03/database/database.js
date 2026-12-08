
import { Platform } from 'react-native';

let db;
let webData = null;

const STORAGE_KEY = 'student_app_database';

const initialClasses = [
  { id: 1, name: 'CNTT 1' },
  { id: 2, name: 'CNTT 2' },
  { id: 3, name: 'Thiết kế đồ họa' }
];

const initialStudents = [
  [1,'SV001','Nguyễn Văn An','an@gmail.com','0901000001',8],
  [1,'SV002','Trần Văn Bình','binh@gmail.com','0901000002',7],
  [1,'SV003','Lê Hoàng Anh Tiên','chi@gmail.com','0901000003',9],
  [1,'SV004','Phạm Văn Dũng','dung@gmail.com','0901000004',8],
  [1,'SV005','Hoàng Thị Hoa','hoa@gmail.com','0901000005',6],
  [1,'SV006','Vũ Minh Tuấn','tuan@gmail.com','0901000006',8],
  [1,'SV007','Nguyễn Quốc Huy','huy@gmail.com','0901000007',7],
  [2,'SV008','Nguyễn Minh Đức','duc@gmail.com','0901000008',9],
  [2,'SV009','Trần Thị Mai','mai@gmail.com','0901000009',8],
  [2,'SV010','Lê Văn Nam','nam@gmail.com','0901000010',7],
  [2,'SV011','Phạm Thị Lan','lan@gmail.com','0901000011',8],
  [2,'SV012','Hoàng Văn Sơn','son@gmail.com','0901000012',6],
  [2,'SV013','Vũ Thị Ngọc','ngoc@gmail.com','0901000013',9],
  [2,'SV014','Đặng Minh Khoa','khoa@gmail.com','0901000014',7],
  [3,'SV015','Nguyễn Thị Hương','huong@gmail.com','0901000015',8],
  [3,'SV016','Trần Quốc Bảo','bao@gmail.com','0901000016',9],
  [3,'SV017','Lê Minh Phúc','phuc@gmail.com','0901000017',7],
  [3,'SV018','Phạm Văn Long','long@gmail.com','0901000018',6],
  [3,'SV019','Hoàng Thị Thảo','thao@gmail.com','0901000019',8],
  [3,'SV020','Vũ Quốc Việt','viet@gmail.com','0901000020',9]
];

function saveWebData() {
  if (Platform.OS === 'web' && webData) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(webData));
  }
}

function createInitialData() {
  return {
    classes: initialClasses.map(c => ({ ...c })),
    students: initialStudents.map((s, i) => ({
      id: i + 1,
      class_id: s[0],
      code: s[1],
      fullname: s[2],
      email: s[3],
      phone: s[4],
      score: s[5]
    })),
    nextClassId: 4,
    nextStudentId: 21
  };
}

export async function initDatabase() {
  if (Platform.OS === 'web') {
    const saved = localStorage.getItem(STORAGE_KEY);
    webData = saved ? JSON.parse(saved) : createInitialData();
    saveWebData();
    return;
  }

  const SQLite = await import('expo-sqlite');
  db = await SQLite.openDatabaseAsync('student.db');

  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_id INTEGER NOT NULL,
      code TEXT NOT NULL UNIQUE,
      fullname TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      score REAL NOT NULL,
      FOREIGN KEY (class_id) REFERENCES classes(id)
    );
  `);

  const count = await db.getFirstAsync(
    'SELECT COUNT(*) AS total FROM classes'
  );

  if (count.total === 0) {
    for (const c of initialClasses) {
      await db.runAsync(
        'INSERT INTO classes (name) VALUES (?)', c.name
      );
    }

    for (const s of initialStudents) {
      await db.runAsync(
        `INSERT INTO students
        (class_id, code, fullname, email, phone, score)
        VALUES (?, ?, ?, ?, ?, ?)`, ...s
      );
    }
  }
}

export async function getClasses() {
  if (Platform.OS === 'web') {
    return [...webData.classes].sort((a, b) => a.id - b.id);
  }

  return db.getAllAsync('SELECT * FROM classes ORDER BY id');
}

export async function saveClass(name, id) {
  if (!name.trim()) throw new Error('Vui lòng nhập tên lớp');

  if (Platform.OS === 'web') {
    if (id) {
      const c = webData.classes.find(x => Number(x.id) === Number(id));
      if (c) c.name = name.trim();
    } else {
      webData.classes.push({
        id: webData.nextClassId++,
        name: name.trim()
      });
    }

    saveWebData();
    return;
  }

  if (id) {
    return db.runAsync(
      'UPDATE classes SET name = ? WHERE id = ?',
      name.trim(), id
    );
  }

  return db.runAsync(
    'INSERT INTO classes (name) VALUES (?)', name.trim()
  );
}

export async function removeClass(id) {
  const classId = Number(id);

  if (Platform.OS === 'web') {
    webData.students = webData.students.filter(
      s => Number(s.class_id) !== classId
    );

    webData.classes = webData.classes.filter(
      c => Number(c.id) !== classId
    );

    saveWebData();
    return;
  }

  await db.runAsync(
    'DELETE FROM students WHERE class_id = ?', classId
  );

  return db.runAsync(
    'DELETE FROM classes WHERE id = ?', classId
  );
}

export async function getStudents(keyword = '', classId = 0, sort = 'fullname') {
  if (Platform.OS === 'web') {
    const key = keyword.toLowerCase();

    let result = webData.students
      .filter(s =>
        s.code.toLowerCase().includes(key) ||
        s.fullname.toLowerCase().includes(key)
      )
      .filter(s => !Number(classId) ||
        Number(s.class_id) === Number(classId))
      .map(s => ({
        ...s,
        class_name: webData.classes.find(
          c => Number(c.id) === Number(s.class_id)
        )?.name || ''
      }));

    if (sort === 'score') {
      result.sort((a, b) => b.score - a.score);
    } else {
      result.sort((a, b) =>
        a.fullname.localeCompare(b.fullname, 'vi')
      );
    }

    return result;
  }

  const order = sort === 'score'
    ? 'score DESC'
    : 'fullname COLLATE NOCASE ASC';

  return db.getAllAsync(
    `SELECT students.*, classes.name AS class_name
     FROM students
     JOIN classes ON students.class_id = classes.id
     WHERE (code LIKE ? OR fullname LIKE ?)
     AND (? = 0 OR class_id = ?)
     ORDER BY ${order}`,
    `%${keyword}%`, `%${keyword}%`,
    classId, classId
  );
}

export async function saveStudent(s, id) {
  if (
    !s.code?.trim() ||
    !s.fullname?.trim() ||
    !s.email?.trim() ||
    !s.phone?.trim()
  ) {
    throw new Error('Vui lòng nhập đầy đủ thông tin');
  }

  const score = Number(s.score);

  if (!Number.isFinite(score) || score < 0 || score > 10) {
    throw new Error('Điểm phải từ 0 đến 10');
  }

  if (Platform.OS === 'web') {
    const duplicate = webData.students.some(
      x => x.code.toLowerCase() === s.code.trim().toLowerCase()
        && Number(x.id) !== Number(id)
    );

    if (duplicate) throw new Error('Mã sinh viên đã tồn tại');

    if (!webData.classes.some(
      c => Number(c.id) === Number(s.class_id)
    )) {
      throw new Error('Vui lòng chọn lớp hợp lệ');
    }

    if (id) {
      const index = webData.students.findIndex(
        x => Number(x.id) === Number(id)
      );

      if (index !== -1) {
        webData.students[index] = {
          ...s,
          id: Number(id),
          class_id: Number(s.class_id),
          code: s.code.trim(),
          fullname: s.fullname.trim(),
          email: s.email.trim(),
          phone: s.phone.trim(),
          score
        };
      }
    } else {
      webData.students.push({
        ...s,
        id: webData.nextStudentId++,
        class_id: Number(s.class_id),
        code: s.code.trim(),
        fullname: s.fullname.trim(),
        email: s.email.trim(),
        phone: s.phone.trim(),
        score
      });
    }

    saveWebData();
    return;
  }

  if (id) {
    return db.runAsync(
      `UPDATE students SET class_id=?, code=?, fullname=?,
       email=?, phone=?, score=? WHERE id=?`,
      s.class_id, s.code.trim(), s.fullname.trim(),
      s.email.trim(), s.phone.trim(), score, id
    );
  }

  return db.runAsync(
    `INSERT INTO students
     (class_id, code, fullname, email, phone, score)
     VALUES (?, ?, ?, ?, ?, ?)`,
    s.class_id, s.code.trim(), s.fullname.trim(),
    s.email.trim(), s.phone.trim(), score
  );
}

export async function removeStudent(id) {
  const studentId = Number(id);

  if (Platform.OS === 'web') {
    webData.students = webData.students.filter(
      s => Number(s.id) !== studentId
    );

    saveWebData();
    return;
  }

  return db.runAsync(
    'DELETE FROM students WHERE id = ?', studentId
  );
}

export async function getStatistics() {
  if (Platform.OS === 'web') {
    return webData.classes.map(c => {
      const students = webData.students.filter(
        s => Number(s.class_id) === Number(c.id)
      );

      const total = students.length;
      const average = total
        ? Number((
          students.reduce((sum, s) => sum + s.score, 0) / total
        ).toFixed(2))
        : 0;

      return {
        id: c.id,
        name: c.name,
        total,
        average
      };
    });
  }

  return db.getAllAsync(`
    SELECT classes.id, classes.name,
    COUNT(students.id) AS total,
    ROUND(AVG(students.score), 2) AS average
    FROM classes
    LEFT JOIN students ON classes.id = students.class_id
    GROUP BY classes.id
  `);
}
