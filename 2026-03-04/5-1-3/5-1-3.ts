//1. 기본 원시 타입 배열
let student: string;
let age: number;
let graduate: boolean;
let lecture: string[];

//2. 튜플
let point3D: [number, number, number];

//3. 리터럴과 유니온
let role: "admin" | "manager" | "user";

//4. 객체와 Record
let subjectScores: Record<string, number> = {
  math: 90,
  englist: 85,
};

//5. 교차 타입
type BasicUser = {
  name: "이영연";
  age: 27;
};

type Contact = {
  email: "123@example.com";
  phone: "010-1234-5678";
};

type EmployeeProfile = BasicUser & Contact;

//6. 함수 시그니처와 매개변수 타입
const evaluateEmployee = (emp: EmployeeProfile): "해고됨" | "승진함" => {
  if (emp.age > 30) return "승진함";
  return "해고됨";
};
