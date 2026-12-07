/* TAALIM v0 — البيانات الأساسية: الصفوف، المواد، بنك الأسئلة، البيانات التجريبية */

export const STAGES = [
  { id: 'prep', name: 'تمهيدي' },
  { id: 'primary', name: 'ابتدائي' },
  { id: 'middle', name: 'إعدادي' },
  { id: 'secondary', name: 'ثانوي' },
];

export const GRADES = [
  { id: 'kg1', name: 'KG1', short: 'KG1', stage: 'prep', order: 0 },
  { id: 'kg2', name: 'KG2', short: 'KG2', stage: 'prep', order: 1 },
  { id: 'p1', name: 'الأول الابتدائي', short: 'أولى ابتدائي', stage: 'primary', order: 2 },
  { id: 'p2', name: 'الثاني الابتدائي', short: 'تانية ابتدائي', stage: 'primary', order: 3 },
  { id: 'p3', name: 'الثالث الابتدائي', short: 'تالتة ابتدائي', stage: 'primary', order: 4 },
  { id: 'p4', name: 'الرابع الابتدائي', short: 'رابعة ابتدائي', stage: 'primary', order: 5 },
  { id: 'p5', name: 'الخامس الابتدائي', short: 'خامسة ابتدائي', stage: 'primary', order: 6 },
  { id: 'p6', name: 'السادس الابتدائي', short: 'سادسة ابتدائي', stage: 'primary', order: 7 },
  { id: 'm1', name: 'الأول الإعدادي', short: 'أولى إعدادي', stage: 'middle', order: 8 },
  { id: 'm2', name: 'الثاني الإعدادي', short: 'تانية إعدادي', stage: 'middle', order: 9 },
  { id: 'm3', name: 'الثالث الإعدادي', short: 'تالتة إعدادي', stage: 'middle', order: 10 },
  { id: 's1', name: 'الأول الثانوي', short: 'أولى ثانوي', stage: 'secondary', order: 11 },
  { id: 's2', name: 'الثاني الثانوي', short: 'تانية ثانوي', stage: 'secondary', order: 12 },
  { id: 's3', name: 'الثالث الثانوي', short: 'تالتة ثانوي', stage: 'secondary', order: 13 },
];

export const CURRICULA = [
  { id: 'national', name: 'المنهج الوطني المصري', available: true },
  { id: 'igcse', name: 'IGCSE / IGCSE', available: false, note: 'قريباً' },
];

export function gradeById(id) {
  return GRADES.find((g) => g.id === id) || GRADES[13];
}

export function gradeLabel(id) {
  return gradeById(id).name;
}

/* المواد بتتولد من الصف: نفس الهيكل لكل الصفوف، والمحتوى التفصيلي بيتفتح صف صف */
const SUBJECT_SETS = {
  prep: [
    { id: 'ar', name: 'لغة عربية', icon: '📖' },
    { id: 'math', name: 'حساب وأرقام', icon: '🔢' },
    { id: 'en', name: 'إنجليزي', icon: '🔤' },
    { id: 'skills', name: 'مهارات وحكايات', icon: '🎨' },
  ],
  primary: [
    { id: 'ar', name: 'لغة عربية', icon: '📖' },
    { id: 'math', name: 'رياضيات', icon: '🔢' },
    { id: 'en', name: 'إنجليزي', icon: '🔤' },
    { id: 'science', name: 'علوم', icon: '🔬' },
    { id: 'social', name: 'دراسات اجتماعية', icon: '🗺️' },
    { id: 'religion', name: 'تربية دينية', icon: '🕌' },
  ],
  middle: [
    { id: 'ar', name: 'لغة عربية', icon: '📖' },
    { id: 'math', name: 'رياضيات', icon: '🔢' },
    { id: 'science', name: 'علوم', icon: '🔬' },
    { id: 'en', name: 'إنجليزي', icon: '🔤' },
    { id: 'social', name: 'دراسات اجتماعية', icon: '🗺️' },
    { id: 'religion', name: 'تربية دينية', icon: '🕌' },
  ],
  secondary: [
    { id: 'physics', name: 'فيزياء', icon: '⚛️' },
    { id: 'chemistry', name: 'كيمياء', icon: '🧪' },
    { id: 'biology', name: 'أحياء', icon: '🧬' },
    { id: 'math', name: 'رياضيات', icon: '📐' },
    { id: 'ar', name: 'لغة عربية', icon: '📖' },
    { id: 'en', name: 'إنجليزي', icon: '🔤' },
    { id: 'lang2', name: 'لغة ثانية', icon: '🗣️' },
  ],
};

/* مواد الصف حسب المرحلة */
export function subjectsForGrade(gradeId) {
  const g = gradeById(gradeId);
  return SUBJECT_SETS[g.stage] || SUBJECT_SETS.secondary;
}

export function subjectById(gradeId, subjectId) {
  return subjectsForGrade(gradeId).find((s) => s.id === subjectId) || subjectsForGrade(gradeId)[0];
}

/* محتوى البذرة: تالتة ثانوي — فيزياء فقط */
export const PHYSICS_TOPICS = [
  {
    id: 'current',
    name: 'التيار الكهربي وقانون أوم',
    summary:
      'التيار الكهربي هو حركة الشحنات الكهربية في موصل، وشدته كمية الشحنة المارّة في الثانية (I = Q/t). قانون أوم بيربط بين فرق الجهد والتيار والمقاومة: V = I R، والمقاومة بتتوقف على نوع المادة وطول السلك ومساحة مقطعه.',
    keywords: ['تيار', 'أوم', 'مقاومة', 'جهد', 'شحنة', 'سلك', 'أمبير', 'فولت'],
  },
  {
    id: 'circuits',
    name: 'التوصيل على التوالي والتوازي',
    summary:
      'في التوصيل على التوالي التيار ثابت والمقاومات بتتجمع (R = R1 + R2)، وفي التوصيل على التوازي فرق الجهد ثابت ومقلوب المقاومة المكافئة بيتجمع (1/R = 1/R1 + 1/R2).',
    keywords: ['توالي', 'توازي', 'مقاومة مكافئة', 'دائرة'],
  },
  {
    id: 'emf',
    name: 'الدوائر الكهربية والقوة الدافعة',
    summary:
      'القوة الدافعة الكهربية هي الشغل المبذول لنقل وحدة الشحنة داخل المصدر، وبتساوي V + I r. المقاومة الداخلية للمصدر بتقلل الجهد المتاح للدائرة الخارجية.',
    keywords: ['قوة دافعة', 'بطارية', 'مقاومة داخلية', 'دائرة'],
  },
  {
    id: 'magnetism',
    name: 'المجال المغناطيسي',
    summary:
      'السلك اللي بيمر فيه تيار بيعمل مجال مغناطيسي حواليه، وكثافة الفيض المغناطيسي بتزيد بزيادة التيار وبتقل بزيادة البعد عن السلك. قاعدة اليد اليمنى بتحدد اتجاه المجال.',
    keywords: ['مجال مغناطيسي', 'فيض', 'ملف', 'سلك', 'يد يمنى'],
  },
  {
    id: 'induction',
    name: 'الحث الكهرومغناطيسي',
    summary:
      'تغيّر الفيض المغناطيسي اللي بيقطع ملف بيولّد قوة دافعة مستحثة (قانون فاراداي)، واتجاه التيار المستحث بيعارض التغير (قانون لنز).',
    keywords: ['حث', 'فاراداي', 'لنز', 'فيض', 'ملف'],
  },
  {
    id: 'modern',
    name: 'الفيزياء الحديثة',
    summary:
      'فيزياء الكم بتقول إن الطاقة بتنتقل في صورة كمّات (فوتونات)، وطاقة الفوتون E = h f. الظاهرة الكهروضوئية بتأكد إن الضوء عنده طبيعة جسيمية، وطول موجة دي برولي λ = h / (m v).',
    keywords: ['كم', 'فوتون', 'كهروضوئية', 'دي برولي', 'بلانك', 'طاقة'],
  },
  {
    id: 'nuclear',
    name: 'الفيزياء النووية',
    summary:
      'الكتلة والنشاط الإشعاعي: القانون E = mc²، والانحلال الإشعاعي بيتبع دالة أسية، وعمر النصف هو الزمن اللي بتقل فيه الكمية للنصف.',
    keywords: ['نووي', 'إشعاع', 'عمر النصف', 'كتلة', 'طاقة'],
  },
];

/* بنك أسئلة الفيزياء — تالتة ثانوي (بيانات تجريبية) */
export const QUESTION_BANK = [
  {
    id: 'q1',
    topic: 'current',
    difficulty: 'easy',
    text: 'سلك بيعدي فيه تيار شدته 2 أمبير. كمية الشحنة اللي بتعدي في 5 ثواني تساوي:',
    options: ['2.5 كولوم', '10 كولوم', '0.4 كولوم', '7 كولوم'],
    answer: 1,
    explanation: 'Q = I × t = 2 × 5 = 10 كولوم.',
  },
  {
    id: 'q2',
    topic: 'current',
    difficulty: 'easy',
    text: 'مقاومة 20 أوم متوصلة على فرق جهد 40 فولت، شدة التيار فيها:',
    options: ['0.5 أمبير', '2 أمبير', '800 أمبير', '20 أمبير'],
    answer: 1,
    explanation: 'I = V / R = 40 / 20 = 2 أمبير.',
  },
  {
    id: 'q3',
    topic: 'current',
    difficulty: 'medium',
    text: 'لو ضاعفنا طول سلك مع ثبات نوع المادة ومساحة المقطع، المقاومة:',
    options: ['تقل للنصف', 'تزيد للضعف', 'تفضل ثابتة', 'تزيد 4 مرات'],
    answer: 1,
    explanation: 'R = ρL / A، فالمقاومة بتتناسب طردياً مع الطول.',
  },
  {
    id: 'q4',
    topic: 'circuits',
    difficulty: 'easy',
    text: 'مقاومتان 6 أوم و3 أوم متوصلتان على التوالي، المقاومة المكافئة:',
    options: ['2 أوم', '9 أوم', '4.5 أوم', '18 أوم'],
    answer: 1,
    explanation: 'في التوالي بنجمع: 6 + 3 = 9 أوم.',
  },
  {
    id: 'q5',
    topic: 'circuits',
    difficulty: 'medium',
    text: 'مقاومتان 6 أوم و3 أوم متوصلتان على التوازي، المقاومة المكافئة:',
    options: ['9 أوم', '4.5 أوم', '2 أوم', '1.5 أوم'],
    answer: 2,
    explanation: '1/R = 1/6 + 1/3 = 1/2، إذن R = 2 أوم.',
  },
  {
    id: 'q6',
    topic: 'circuits',
    difficulty: 'hard',
    text: 'في دائرة على التوازي، لو زادت مقاومة أحد الفرعين مع ثبات الباقي، شدة التيار الكلي:',
    options: ['تزيد', 'تقل', 'تفضل ثابتة', 'تبقى صفر'],
    answer: 1,
    explanation: 'زيادة مقاومة فرع بتقلل تياره، فالمقاومة المكافئة تزيد والتيار الكلي يقل.',
  },
  {
    id: 'q7',
    topic: 'emf',
    difficulty: 'medium',
    text: 'بطارية قوتها الدافعة 12 فولت ومقاومتها الداخلية 1 أوم، وبتغذي مقاومة خارجية 5 أوم. شدة التيار:',
    options: ['2 أمبير', '2.4 أمبير', '12 أمبير', '0.5 أمبير'],
    answer: 0,
    explanation: 'I = ε / (R + r) = 12 / 6 = 2 أمبير.',
  },
  {
    id: 'q8',
    topic: 'magnetism',
    difficulty: 'easy',
    text: 'كثافة الفيض المغناطيسي عند سلك مستقيم بتتناسب مع:',
    options: ['مربع البعد عن السلك', 'شدة التيار طردياً', 'مساحة مقطع السلك', 'طول السلك عكسياً'],
    answer: 1,
    explanation: 'B = μI / (2πr)، يعني بتتناسب طردياً مع التيار وعكسياً مع البعد.',
  },
  {
    id: 'q9',
    topic: 'induction',
    difficulty: 'medium',
    text: 'قانون فاراداي للحث الكهرومغناطيسي بيربط القوة الدافعة المستحثة بـ:',
    options: ['معدل تغيّر الفيض المغناطيسي', 'مربع الفيض', 'مقاومة الملف', 'طول السلك'],
    answer: 0,
    explanation: 'ε = -N (ΔΦ / Δt)، أي معدل تغيّر الفيض.',
  },
  {
    id: 'q10',
    topic: 'induction',
    difficulty: 'hard',
    text: 'قانون لنز بيقول إن اتجاه التيار المستحث:',
    options: [
      'في نفس اتجاه التغيّر في الفيض',
      'بيعارض التغيّر اللي عمله',
      'دايماً في اتجاه عقارب الساعة',
      'مش بيتحدد',
    ],
    answer: 1,
    explanation: 'التيار المستحث بيعارض السبب اللي عمله (حفظ الطاقة).',
  },
  {
    id: 'q11',
    topic: 'modern',
    difficulty: 'medium',
    text: 'طاقة الفوتون بتزيد لما:',
    options: ['يزيد الطول الموجي', 'يقل التردد', 'يزيد التردد', 'تزيد شدة الضوء'],
    answer: 2,
    explanation: 'E = h f، فالطاقة بتتناسب طردياً مع التردد ومش بتعتمد على الشدة.',
  },
  {
    id: 'q12',
    topic: 'modern',
    difficulty: 'hard',
    text: 'الظاهرة الكهروضوئية بتأكد إن الضوء:',
    options: ['موجة طولية', 'له طبيعة جسيمية', 'مش بيتأثر بالمادة', 'سرعة أقل في الفراغ'],
    answer: 1,
    explanation: 'انبعاث الإلكترونات لحظياً عند تردد معين بيثبت الطبيعة الجسيمية (فوتونات).',
  },
  {
    id: 'q13',
    topic: 'nuclear',
    difficulty: 'easy',
    text: 'عمر النصف لمادة مشعة 10 سنين، بعد 20 سنة الكمية المتبقية:',
    options: ['نصف', 'ربع', 'صفر', 'ثلاثة أرباع'],
    answer: 1,
    explanation: '20 سنة = عمرين نصف، إذن (1/2)² = ربع الكمية.',
  },
  {
    id: 'q14',
    topic: 'nuclear',
    difficulty: 'medium',
    text: 'العلاقة E = mc² بتوضح إن:',
    options: ['الكتلة تتحول لطاقة', 'الطاقة تتحول لحرارة فقط', 'الكتلة ثابتة دايماً', 'الضوء له كتلة سكون'],
    answer: 0,
    explanation: 'فرق الكتلة في التفاعلات النووية بيظهر كطاقة.',
  },
];

export const DEMO_PARENT = {
  name: 'ولي أمر تجريبي',
  email: 'demo@taalim.app',
  password: 'demo1234',
};

export const DEMO_CHILDREN = [
  {
    id: 'c1',
    name: 'يوسف',
    gradeId: 's3',
    curriculum: 'national',
    color: 'royal',
    progress: { physics: 62, chemistry: 24, math: 41 },
    exams: [
      { id: 'e1', date: '2026-11-28', subject: 'فيزياء', title: 'التيار الكهربي وقانون أوم', score: 18, total: 20 },
      { id: 'e2', date: '2026-11-21', subject: 'فيزياء', title: 'الفيزياء الحديثة', score: 16, total: 20 },
      { id: 'e3', date: '2026-11-14', subject: 'فيزياء', title: 'التوصيل على التوالي والتوازي', score: 14, total: 20 },
    ],
    homeworks: [
      { id: 'h1', date: '2026-11-30', subject: 'فيزياء', title: 'واجب الدوائر الكهربية', score: 8, total: 10, note: 'خطأ في حساب المقاومة المكافئة على التوازي' },
    ],
  },
  {
    id: 'c2',
    name: 'مريم',
    gradeId: 's1',
    curriculum: 'national',
    color: 'purple',
    progress: { physics: 34, math: 45 },
    exams: [
      { id: 'e4', date: '2026-11-26', subject: 'رياضيات', title: 'الجبر — كثيرات الحدود', score: 14, total: 20 },
    ],
    homeworks: [],
  },
];
