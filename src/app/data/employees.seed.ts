import { Employee, EmployeeStatus } from '../models/employee.model';
import { EMPLOYEE_GROUPS } from './groups.seed';

const FIRST_NAMES = [
  'Aditya', 'Agung', 'Aisyah', 'Alif', 'Amalia', 'Andi', 'Angga', 'Anisa',
  'Ardian', 'Arief', 'Ayu', 'Bagas', 'Bayu', 'Bima', 'Budi', 'Cahya',
  'Citra', 'Daffa', 'Danang', 'Dea', 'Dedi', 'Deni', 'Desi', 'Dewi',
  'Dimas', 'Dina', 'Dwi', 'Eka', 'Eko', 'Elsa', 'Fajar', 'Farah',
  'Farhan', 'Febri', 'Fikri', 'Fitri', 'Galih', 'Gilang', 'Gita', 'Hadi',
  'Hana', 'Hendra', 'Ilham', 'Indah', 'Indra', 'Intan', 'Irfan', 'Joko',
  'Kartika', 'Kevin', 'Laras', 'Lestari', 'Lutfi', 'Maya', 'Mega', 'Mila',
  'Nadia', 'Nanda', 'Naufal', 'Nia', 'Nita', 'Nugroho', 'Nurul', 'Oki',
  'Pandu', 'Prasetyo', 'Putra', 'Putri', 'Raka', 'Rama', 'Rani', 'Ratna',
  'Reza', 'Rian', 'Rina', 'Rini', 'Rio', 'Riska', 'Rizky', 'Salsa',
  'Sandi', 'Sari', 'Satria', 'Sinta', 'Siti', 'Sri', 'Taufik', 'Teguh',
  'Tiara', 'Tio', 'Tri', 'Utami', 'Vina', 'Wahyu', 'Widi', 'Wulan',
  'Yoga', 'Yogi', 'Yuda', 'Yudi', 'Yuli', 'Yusuf', 'Zahra', 'Zaki', 'Zulfikar',
];

const LAST_NAMES = [
  'Pratama', 'Santoso', 'Wijaya', 'Saputra', 'Hidayat', 'Kusuma', 'Nugraha',
  'Ramadhan', 'Permana', 'Setiawan', 'Utomo', 'Gunawan', 'Wibowo', 'Mahendra',
  'Suryadi', 'Hartono', 'Kurniawan', 'Purnama', 'Firmansyah', 'Hakim',
  'Susanto', 'Rahmawati', 'Lestari', 'Anggraini', 'Puspita', 'Sari',
  'Cahyono', 'Prabowo', 'Haryanto', 'Salim', 'Tanjung', 'Siregar',
  'Nasution', 'Halim', 'Budiman', 'Wahyudi', 'Mulyadi', 'Chandra', 'Irawan', 'Pangestu',
];

const GROUP_DESCRIPTIONS: Record<string, string[]> = {
  'Engineering': [
    'Maintains internal backoffice APIs and core service reliability.',
    'Builds web interfaces and component libraries for operational teams.',
    'Handles automated testing pipelines and release quality checks.',
  ],
  'Product Management': [
    'Coordinates quarterly roadmap priorities with engineering and operations.',
    'Writes product specifications and tracks feature adoption metrics.',
  ],
  'Design & Research': [
    'Conducts usability interviews and maintains the internal design system.',
    'Designs workflow prototypes for HR and finance backoffice modules.',
  ],
  'Data & Analytics': [
    'Builds operational dashboards and validates monthly reporting pipelines.',
    'Prepares workforce analytics and ad-hoc SQL queries for leadership.',
  ],
  'Finance & Accounting': [
    'Manages monthly payroll reconciliation and vendor invoice verification.',
    'Prepares budget variance reports and quarterly audit documentation.',
  ],
  'People Operations': [
    'Oversees onboarding workflows, employee records, and policy updates.',
    'Coordinates recruitment schedules and performance review cycles.',
  ],
  'Customer Success': [
    'Supports enterprise account onboarding and resolves escalated tickets.',
    'Tracks client health metrics and leads quarterly business reviews.',
  ],
  'Sales & Partnerships': [
    'Manages B2B pipeline outreach and regional partnership agreements.',
    'Prepares commercial proposals and coordinates contract renewals.',
  ],
  'Legal & Compliance': [
    'Reviews vendor agreements and monitors regulatory compliance checklists.',
    'Maintains internal data governance policies and contract templates.',
  ],
  'IT Infrastructure': [
    'Administers internal cloud environments, access controls, and backups.',
    'Manages corporate workstation provisioning and network security alerts.',
  ],
};

const GROUP_BASE_SALARY: Record<string, number> = {
  'Engineering': 14_500_000,
  'Product Management': 15_000_000,
  'Design & Research': 12_000_000,
  'Data & Analytics': 13_500_000,
  'Finance & Accounting': 11_000_000,
  'People Operations': 9_500_000,
  'Customer Success': 8_500_000,
  'Sales & Partnerships': 10_500_000,
  'Legal & Compliance': 13_000_000,
  'IT Infrastructure': 12_500_000,
};

function pickStatus(index: number): EmployeeStatus {
  const mod = index % 20;
  if (mod === 19) return 'Inactive';
  if (mod === 17 || mod === 18) return 'On Leave';
  if (mod >= 14) return 'Probation';
  return 'Active';
}

function buildBirthDate(index: number): string {
  const year = 1984 + (index % 17); // 1984 - 2000
  const month = String((index % 12) + 1).padStart(2, '0');
  const day = String(((index * 7) % 27) + 1).padStart(2, '0');
  const hour = String(8 + (index % 10)).padStart(2, '0');
  const minute = index % 2 === 0 ? '00' : '30';
  return `${year}-${month}-${day}T${hour}:${minute}:00`;
}

export function createSeedEmployees(): Employee[] {
  const usedUsernames = new Set<string>();

  return FIRST_NAMES.map((firstName, index) => {
    const lastName = LAST_NAMES[(index * 3 + 5) % LAST_NAMES.length];
    const baseUsername = `${firstName}.${lastName}`.toLowerCase();
    let username = baseUsername;
    let suffix = 2;

    while (usedUsernames.has(username)) {
      username = `${baseUsername}${suffix}`;
      suffix += 1;
    }
    usedUsernames.add(username);

    const group = EMPLOYEE_GROUPS[index % EMPLOYEE_GROUPS.length];
    const descriptions = GROUP_DESCRIPTIONS[group];
    const description = descriptions[index % descriptions.length];

    const baseSalary = GROUP_BASE_SALARY[group];
    const variance = ((index * 13) % 15) * 500_000;
    const basicSalary = baseSalary + variance;

    return {
      username,
      firstName,
      lastName,
      email: `${username}@peopledesk.co.id`,
      birthDate: buildBirthDate(index),
      basicSalary,
      status: pickStatus(index),
      group,
      description,
    };
  });
}
