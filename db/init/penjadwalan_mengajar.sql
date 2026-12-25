-- penjadwalan_mengajar.jurusan definition

CREATE TABLE `jurusan` (
  `id` tinyint(4) NOT NULL AUTO_INCREMENT,
  `nama_jurusan` varchar(30) NOT NULL,
  `singkatan` varchar(8) NOT NULL,
  `tahun_dibuka` varchar(4) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=7 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


-- penjadwalan_mengajar.mapel definition

CREATE TABLE `mapel` (
  `id` tinyint(4) NOT NULL AUTO_INCREMENT,
  `nama_mapel` varchar(30) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=9 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


-- penjadwalan_mengajar.`role` definition

CREATE TABLE `role` (
  `id` tinyint(4) NOT NULL AUTO_INCREMENT,
  `nama_role` varchar(20) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


-- penjadwalan_mengajar.ruangan definition

CREATE TABLE `ruangan` (
  `id` smallint(6) NOT NULL AUTO_INCREMENT,
  `nama_ruangan` varchar(30) NOT NULL,
  `lantai` varchar(2) DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


-- penjadwalan_mengajar.akun definition

CREATE TABLE `akun` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `id_role` tinyint(4) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `akun_unique_email` (`email`),
  KEY `akun_role_FK` (`id_role`),
  CONSTRAINT `akun_role_FK` FOREIGN KEY (`id_role`) REFERENCES `role` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=12 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


-- penjadwalan_mengajar.guru definition

CREATE TABLE `guru` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `id_akun` int(10) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `guru_akun_FK` (`id_akun`),
  CONSTRAINT `guru_akun_FK` FOREIGN KEY (`id_akun`) REFERENCES `akun` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


-- penjadwalan_mengajar.kelas_jurusan definition

CREATE TABLE `kelas_jurusan` (
  `id` smallint(6) NOT NULL AUTO_INCREMENT,
  `tingkat_kelas` enum('X','XI','XII') NOT NULL,
  `nomor` varchar(2) NOT NULL,
  `id_jurusan` tinyint(4) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `kelas_jurusan_jurusan_FK` (`id_jurusan`),
  CONSTRAINT `kelas_jurusan_jurusan_FK` FOREIGN KEY (`id_jurusan`) REFERENCES `jurusan` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


-- penjadwalan_mengajar.lab_jurusan definition

CREATE TABLE `lab_jurusan` (
  `id` tinyint(4) NOT NULL AUTO_INCREMENT,
  `id_jurusan` tinyint(4) NOT NULL,
  `id_ruangan` smallint(6) NOT NULL,
  `nama_lab` varchar(30) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `lab_jurusan_jurusan_FK` (`id_jurusan`),
  KEY `lab_jurusan_ruangan_FK` (`id_ruangan`),
  CONSTRAINT `lab_jurusan_jurusan_FK` FOREIGN KEY (`id_jurusan`) REFERENCES `jurusan` (`id`),
  CONSTRAINT `lab_jurusan_ruangan_FK` FOREIGN KEY (`id_ruangan`) REFERENCES `ruangan` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=6 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


-- penjadwalan_mengajar.siswa definition

CREATE TABLE `siswa` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `id_akun` int(10) NOT NULL,
  `id_kelas` smallint(6) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `siswa_kelas_jurusan_FK` (`id_kelas`),
  KEY `siswa_akun_FK` (`id_akun`),
  CONSTRAINT `siswa_akun_FK` FOREIGN KEY (`id_akun`) REFERENCES `akun` (`id`),
  CONSTRAINT `siswa_kelas_jurusan_FK` FOREIGN KEY (`id_kelas`) REFERENCES `kelas_jurusan` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=11 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


-- penjadwalan_mengajar.admin definition

CREATE TABLE `admin` (
  `id` smallint(6) NOT NULL AUTO_INCREMENT,
  `id_akun` int(10) NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `admin_akun_FK` (`id_akun`),
  CONSTRAINT `admin_akun_FK` FOREIGN KEY (`id_akun`) REFERENCES `akun` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=8 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;


-- penjadwalan_mengajar.jadwal_pelajaran definition

CREATE TABLE `jadwal_pelajaran` (
  `id` int(10) NOT NULL AUTO_INCREMENT,
  `id_ruangan` smallint(6) NOT NULL,
  `id_guru` int(10) NOT NULL,
  `id_kelas` smallint(6) NOT NULL,
  `id_mapel` tinyint(4) NOT NULL,
  `hari` enum('senin','selasa','rabu','kamis','jumat') NOT NULL,
  `waktu_mulai` time NOT NULL,
  `waktu_selesai` time NOT NULL,
  `created_at` timestamp NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NULL DEFAULT NULL,
  PRIMARY KEY (`id`),
  KEY `jadwal_pelajaran_ruangan_FK` (`id_ruangan`),
  KEY `jadwal_pelajaran_mapel_FK` (`id_mapel`),
  KEY `jadwal_pelajaran_kelas_jurusan_FK` (`id_kelas`),
  KEY `jadwal_pelajaran_guru_FK` (`id_guru`),
  CONSTRAINT `jadwal_pelajaran_guru_FK` FOREIGN KEY (`id_guru`) REFERENCES `guru` (`id`),
  CONSTRAINT `jadwal_pelajaran_kelas_jurusan_FK` FOREIGN KEY (`id_kelas`) REFERENCES `kelas_jurusan` (`id`),
  CONSTRAINT `jadwal_pelajaran_mapel_FK` FOREIGN KEY (`id_mapel`) REFERENCES `mapel` (`id`),
  CONSTRAINT `jadwal_pelajaran_ruangan_FK` FOREIGN KEY (`id_ruangan`) REFERENCES `ruangan` (`id`)
) ENGINE=InnoDB AUTO_INCREMENT=17 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_uca1400_ai_ci;

-- Data awal supaya bisa login
INSERT INTO role (id, nama_role) VALUES (1, 'admin'), (2, 'guru'), (3, 'siswa');
INSERT INTO akun (id, username, email, password, id_role)
VALUES (1, 'admin', 'admin@example.com', 'admin123', 1);
INSERT INTO admin (id_akun) VALUES (1);
