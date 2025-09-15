import React, { useState } from "react";

const questions = [
  {
    id: 1,
    question: "React là gì?",
    options: ["Thư viện JS", "Ngôn ngữ lập trình", "Trình duyệt", "Hệ điều hành"],
    answer: 0,
  },
  {
    id: 2,
    question: "JSX là gì?",
    options: [
      "Một loại CSS",
      "Cú pháp mở rộng của JavaScript",
      "Một framework",
      "Một hàm toán học",
    ],
    answer: 1,
  },
  {
    id: 3,
    question: "useState dùng để làm gì?",
    options: [
      "Quản lý trạng thái",
      "Kết nối API",
      "Tạo component",
      "Xử lý sự kiện chuột",
    ],
    answer: 0,
  },
];

function Quiz() {
  const [current, setCurrent] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const handleSelect = (optIdx) => {
    if (optIdx === questions[current].answer) {
      setCorrectCount(correctCount + 1);
    }
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      setFinished(true);
    }
  };

  return (
    <div>
      <h2>Quiz App</h2>
      {!finished ? (
        <div style={{ marginBottom: 16 }}>
          <div>
            {current + 1}. {questions[current].question}
          </div>
          {questions[current].options.map((opt, optIdx) => (
            <button
              key={optIdx}
              style={{ margin: "4px 8px 4px 0" }}
              onClick={() => handleSelect(optIdx)}
            >
              {opt}
            </button>
          ))}
        </div>
      ) : (
        <div>
          <strong>
            Bạn trả lời đúng {correctCount}/{questions.length} câu.
          </strong>
        </div>
      )}
    </div>
  );
}

export default Quiz;