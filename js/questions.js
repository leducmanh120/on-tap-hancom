// 39 câu hỏi Hancom Office 2010
window.HANCOM_QUESTIONS = [
  // BỘ 1: 객관식 (20 câu)
  {
    id: 'b1_mc_01', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '01 / 20',
    question: '보고서의 제목을 항상 페이지 위쪽에 표시하고 싶습니다. 어떤 기능을 사용합니까?',
    options: [
      { key: 'A', text: '책갈피' },
      { key: 'B', text: '머리말' },
      { key: 'C', text: '미주' },
      { key: 'D', text: '꼬리말' }
    ],
    answer: 'B',
    explanation: '머리말: đầu trang, dùng cho nội dung lặp ở phần trên.'
  },
  {
    id: 'b1_mc_02', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '02 / 20',
    question: '본문의 여러 제목을 같은 글꼴과 크기로 통일하려면 어떤 기능이 가장 편리합니까?',
    options: [
      { key: 'A', text: '문자표' },
      { key: 'B', text: '쪽 번호 매기기' },
      { key: 'C', text: '한자 변환' },
      { key: 'D', text: '스타일' }
    ],
    answer: 'D',
    explanation: '스타일 giúp áp dụng đồng nhất định dạng.'
  },
  {
    id: 'b1_mc_03', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '03 / 20',
    question: 'A4 용지의 위쪽 여백과 아래쪽 여백을 조절할 때 사용하는 기능은 무엇입니까?',
    options: [
      { key: 'A', text: '편집 용지' },
      { key: 'B', text: '글자 모양' },
      { key: 'C', text: '셀 속성' },
      { key: 'D', text: '보기 설정' }
    ],
    answer: 'A',
    explanation: '편집 용지 dùng để thiết lập khổ giấy, lề và hướng giấy.'
  },
  {
    id: 'b1_mc_04', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '04 / 20',
    question: '두 개의 셀을 하나의 셀로 바꾸려면 어떤 기능을 사용합니까?',
    options: [
      { key: 'A', text: '셀 나누기' },
      { key: 'B', text: '표 삭제' },
      { key: 'C', text: '셀 병합' },
      { key: 'D', text: '쪽 나누기' }
    ],
    answer: 'C',
    explanation: '셀 병합 là gộp ô.'
  },
  {
    id: 'b1_mc_05', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '05 / 20',
    question: '문단의 모든 줄을 왼쪽과 오른쪽 기준에 맞추고 싶습니다. 어떤 정렬입니까?',
    options: [
      { key: 'A', text: '왼쪽 정렬' },
      { key: 'B', text: '양쪽 정렬' },
      { key: 'C', text: '중앙 정렬' },
      { key: 'D', text: '오른쪽 정렬' }
    ],
    answer: 'B',
    explanation: '양쪽 정렬: căn đều hai lề.'
  },
  {
    id: 'b1_mc_06', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '06 / 20',
    question: '글자 크기를 12에서 16으로 바꾸려고 합니다. 일반적으로 어떤 단위입니까?',
    options: [
      { key: 'A', text: 'pt' },
      { key: 'B', text: 'cm' },
      { key: 'C', text: 'kg' },
      { key: 'D', text: 'mm' }
    ],
    answer: 'A',
    explanation: 'Cỡ chữ thường tính bằng point (pt).'
  },
  {
    id: 'b1_mc_07', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '07 / 20',
    question: '인터넷 주소를 클릭하면 해당 웹페이지가 열리도록 만들고 싶습니다. 무엇을 삽입합니까?',
    options: [
      { key: 'A', text: '차트' },
      { key: 'B', text: '각주' },
      { key: 'C', text: '문자표' },
      { key: 'D', text: '하이퍼링크' }
    ],
    answer: 'D',
    explanation: '하이퍼링크 tạo liên kết đến trang web/tài liệu/vị trí.'
  },
  {
    id: 'b1_mc_08', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '08 / 20',
    question: '설명문을 해당 페이지의 아래쪽에 넣고 싶을 때 알맞은 기능은 무엇입니까?',
    options: [
      { key: 'A', text: '미주' },
      { key: 'B', text: '글상자' },
      { key: 'C', text: '각주' },
      { key: 'D', text: '머리말' }
    ],
    answer: 'C',
    explanation: '각주: chú thích cuối trang.'
  },
  {
    id: 'b1_mc_09', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '09 / 20',
    question: '다음 중 문서를 저장하는 단축키로 알맞은 것은 무엇입니까?',
    options: [
      { key: 'A', text: 'Ctrl + S' },
      { key: 'B', text: 'Ctrl + P' },
      { key: 'C', text: 'Ctrl + F' },
      { key: 'D', text: 'Ctrl + A' }
    ],
    answer: 'A',
    explanation: 'Ctrl+S lưu tài liệu.'
  },
  {
    id: 'b1_mc_10', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '10 / 20',
    question: '표의 수치 변화를 시각적으로 나타내는 데 가장 알맞은 개체는 무엇입니까?',
    options: [
      { key: 'A', text: '책갈피' },
      { key: 'B', text: '차트' },
      { key: 'C', text: '글상자' },
      { key: 'D', text: '머리말' }
    ],
    answer: 'B',
    explanation: '차트 biểu diễn dữ liệu bằng biểu đồ.'
  },
  {
    id: 'b1_mc_11', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '11 / 20',
    question: '가로로 긴 표를 한 쪽에 배치하기 위해 용지 방향을 바꾸려고 합니다. 어떤 방향이 알맞습니까?',
    options: [
      { key: 'A', text: '세로' },
      { key: 'B', text: '중앙' },
      { key: 'C', text: '가로' },
      { key: 'D', text: '오른쪽' }
    ],
    answer: 'C',
    explanation: '가로 là hướng ngang.'
  },
  {
    id: 'b1_mc_12', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '12 / 20',
    question: '문서 안의 특정 제목으로 쉽게 이동하려고 합니다. 먼저 그 위치를 표시하는 기능은 무엇입니까?',
    options: [
      { key: 'A', text: '각주' },
      { key: 'B', text: '글머리표' },
      { key: 'C', text: '그림 효과' },
      { key: 'D', text: '책갈피' }
    ],
    answer: 'D',
    explanation: '책갈피 đánh dấu vị trí trong văn bản.'
  },
  {
    id: 'b1_mc_13', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '13 / 20',
    question: '문단 첫 글자를 다른 글자보다 크게 꾸미고 싶습니다. 어떤 기능을 사용합니까?',
    options: [
      { key: 'A', text: '문단 번호' },
      { key: 'B', text: '문단 첫 글자 장식' },
      { key: 'C', text: '글자 찾기' },
      { key: 'D', text: '줄 간격' }
    ],
    answer: 'B',
    explanation: 'Drop cap: trang trí chữ cái đầu đoạn.'
  },
  {
    id: 'b1_mc_14', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '14 / 20',
    question: '다음 중 그림과 본문이 서로 배치되는 방식을 나타내는 것은 무엇입니까?',
    options: [
      { key: 'A', text: '세로 용지' },
      { key: 'B', text: '쪽 번호' },
      { key: 'C', text: '글 뒤로' },
      { key: 'D', text: '글자 색' }
    ],
    answer: 'C',
    explanation: '글 뒤로 là một cách bố trí ảnh phía sau chữ.'
  },
  {
    id: 'b1_mc_15', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '15 / 20',
    question: '문서의 각 페이지를 쉽게 구별하도록 연속 번호를 표시하려면 무엇을 사용합니까?',
    options: [
      { key: 'A', text: '쪽 번호 매기기' },
      { key: 'B', text: '쪽 테두리/배경' },
      { key: 'C', text: '용지 방향' },
      { key: 'D', text: '글꼴 변경' }
    ],
    answer: 'A',
    explanation: '쪽 번호 매기기: đánh số trang.'
  },
  {
    id: 'b1_mc_16', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '16 / 20',
    question: '글자의 종류(예: 바탕, 돋움)를 변경하려면 어떤 기능을 사용합니까?',
    options: [
      { key: 'A', text: '문단 모양' },
      { key: 'B', text: '그림 속성' },
      { key: 'C', text: '셀 속성' },
      { key: 'D', text: '글자 모양' }
    ],
    answer: 'D',
    explanation: '글자 모양: kiểu chữ, cỡ chữ và thuộc tính ký tự.'
  },
  {
    id: 'b1_mc_17', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '17 / 20',
    question: '문단의 줄 사이에 더 넓은 공간을 만들려면 무엇을 조절합니까?',
    options: [
      { key: 'A', text: '글자 색' },
      { key: 'B', text: '용지 방향' },
      { key: 'C', text: '줄 간격' },
      { key: 'D', text: '쪽 번호' }
    ],
    answer: 'C',
    explanation: '줄 간격: giãn dòng.'
  },
  {
    id: 'b1_mc_18', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '18 / 20',
    question: '문서에서 자주 쓰는 기호(★, ※ 등)를 넣으려면 어떤 기능이 편리합니까?',
    options: [
      { key: 'A', text: '문자표' },
      { key: 'B', text: '차트' },
      { key: 'C', text: '표 만들기' },
      { key: 'D', text: '문단 첫 글자 장식' }
    ],
    answer: 'A',
    explanation: '문자표 dùng để chèn ký tự đặc biệt.'
  },
  {
    id: 'b1_mc_19', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '19 / 20',
    question: '문서를 프린터로 출력하기 직전에 실행하는 기능은 무엇입니까?',
    options: [
      { key: 'A', text: '저장' },
      { key: 'B', text: '책갈피' },
      { key: 'C', text: '글자 복사' },
      { key: 'D', text: '인쇄' }
    ],
    answer: 'D',
    explanation: '인쇄: in tài liệu.'
  },
  {
    id: 'b1_mc_20', set: 1, type: 'mc', sectionLabel: '객관식', numLabel: '20 / 20',
    question: '텍스트를 사각형 안에 넣고 독립적으로 배치하려면 어떤 개체를 사용하는 것이 좋습니까?',
    options: [
      { key: 'A', text: '미주' },
      { key: 'B', text: '글상자' },
      { key: 'C', text: '쪽 번호' },
      { key: 'D', text: '문자표' }
    ],
    answer: 'B',
    explanation: '글상자: hộp văn bản.'
  },

  // BỘ 1: O / X (5 câu)
  {
    id: 'b1_ox_01', set: 1, type: 'ox', sectionLabel: 'O / X', numLabel: '01 / 05',
    question: '문서의 표에는 글자와 숫자를 입력할 수 있다.',
    options: [
      { key: 'O', text: '맞다' },
      { key: 'X', text: '틀리다' }
    ],
    answer: 'O',
    explanation: 'Có thể nhập chữ và số vào bảng.'
  },
  {
    id: 'b1_ox_02', set: 1, type: 'ox', sectionLabel: 'O / X', numLabel: '02 / 05',
    question: '꼬리말은 반드시 문서의 맨 위에 표시된다.',
    options: [
      { key: 'O', text: '맞다' },
      { key: 'X', text: '틀리다' }
    ],
    answer: 'X',
    explanation: '꼬리말은 페이지 아래쪽에 표시된다. (Chân trang hiển thị ở phía dưới trang.)'
  },
  {
    id: 'b1_ox_03', set: 1, type: 'ox', sectionLabel: 'O / X', numLabel: '03 / 05',
    question: '스타일을 수정하면 같은 스타일이 적용된 문단의 서식을 통일하는 데 도움이 된다.',
    options: [
      { key: 'O', text: '맞다' },
      { key: 'X', text: '틀리다' }
    ],
    answer: 'O',
    explanation: 'Style giúp thống nhất định dạng các đoạn.'
  },
  {
    id: 'b1_ox_04', set: 1, type: 'ox', sectionLabel: 'O / X', numLabel: '04 / 05',
    question: 'Ctrl + P는 문서에서 단어를 찾는 단축키이다.',
    options: [
      { key: 'O', text: '맞다' },
      { key: 'X', text: '틀리다' }
    ],
    answer: 'X',
    explanation: 'Ctrl+P는 인쇄, Ctrl+F는 찾기이다. (Ctrl+P là in, Ctrl+F mới là tìm kiếm.)'
  },
  {
    id: 'b1_ox_05', set: 1, type: 'ox', sectionLabel: 'O / X', numLabel: '05 / 05',
    question: '그림의 본문과의 배치는 그림과 글의 상대적인 위치를 조절한다.',
    options: [
      { key: 'O', text: '맞다' },
      { key: 'X', text: '틀리다' }
    ],
    answer: 'O',
    explanation: 'Đúng, đây là chức năng bố trí ảnh với văn bản.'
  },

  // BỘ 1: 빈칸 채우기 (2 câu)
  {
    id: 'b1_fill_01', set: 1, type: 'fill', sectionLabel: '빈칸 채우기', numLabel: '01 / 02',
    question: '페이지 위쪽에 반복해서 표시되는 내용은 (1) ____________이고, 아래쪽에 반복해서 표시되는 내용은 (2) ____________이다.',
    blanks: [
      { label: '(1)', answer: '머리말' },
      { label: '(2)', answer: '꼬리말' }
    ],
    modelAnswer: '(1) 머리말, (2) 꼬리말',
    explanation: '머리말 là đầu trang (phía trên), 꼬리말 là chân trang (phía dưới).'
  },
  {
    id: 'b1_fill_02', set: 1, type: 'fill', sectionLabel: '빈칸 채우기', numLabel: '02 / 02',
    question: '문서에서 특정 위치를 표시하는 기능은 (3) ____________이고, 표의 수치 자료를 시각적으로 나타내는 기능은 (4) ____________이다.',
    blanks: [
      { label: '(3)', answer: '책갈피' },
      { label: '(4)', answer: '차트' }
    ],
    modelAnswer: '(3) 책갈피, (4) 차트',
    explanation: '책갈피 đánh dấu vị trí cụ thể trong văn bản; 차트 biểu diễn trực quan dữ liệu số của bảng.'
  },

  // BỘ 2: 객관식 (10 câu)
  {
    id: 'b2_mc_01', set: 2, type: 'mc', sectionLabel: '객관식', numLabel: '01 / 10',
    question: '동아리 안내문에서 매 페이지 아래쪽에 동아리 이름을 표시하려고 합니다. 알맞은 기능은 무엇입니까?',
    options: [
      { key: 'A', text: '머리말' },
      { key: 'B', text: '차트' },
      { key: 'C', text: '꼬리말' },
      { key: 'D', text: '문자표' }
    ],
    answer: 'C',
    explanation: '꼬리말: chân trang.'
  },
  {
    id: 'b2_mc_02', set: 2, type: 'mc', sectionLabel: '객관식', numLabel: '02 / 10',
    question: '본문에 사진을 추가할 때 사용하는 기능으로 알맞은 것은 무엇입니까?',
    options: [
      { key: 'A', text: '입력 → 그림' },
      { key: 'B', text: '서식 → 문단 모양' },
      { key: 'C', text: '보기 → 눈금자' },
      { key: 'D', text: '파일 → 저장' }
    ],
    answer: 'A',
    explanation: '입력 → 그림: chèn hình ảnh.'
  },
  {
    id: 'b2_mc_03', set: 2, type: 'mc', sectionLabel: '객관식', numLabel: '03 / 10',
    question: '표에서 한 셀을 두 개의 셀로 나누려면 무엇을 사용합니까?',
    options: [
      { key: 'A', text: '셀 병합' },
      { key: 'B', text: '쪽 나누기' },
      { key: 'C', text: '글자 모양' },
      { key: 'D', text: '셀 나누기' }
    ],
    answer: 'D',
    explanation: '셀 나누기: tách ô.'
  },
  {
    id: 'b2_mc_04', set: 2, type: 'mc', sectionLabel: '객관식', numLabel: '04 / 10',
    question: '도형의 바깥 테두리를 파란색으로 바꾸고 싶습니다. 어떤 속성을 변경합니까?',
    options: [
      { key: 'A', text: '줄 간격' },
      { key: 'B', text: '선 색' },
      { key: 'C', text: '채우기 색' },
      { key: 'D', text: '글꼴' }
    ],
    answer: 'B',
    explanation: '선 색: màu đường viền.'
  },
  {
    id: 'b2_mc_05', set: 2, type: 'mc', sectionLabel: '객관식', numLabel: '05 / 10',
    question: '보고서 마지막 부분에 여러 설명을 모아 표시하고 싶습니다. 알맞은 기능은 무엇입니까?',
    options: [
      { key: 'A', text: '각주' },
      { key: 'B', text: '머리말' },
      { key: 'C', text: '미주' },
      { key: 'D', text: '글상자' }
    ],
    answer: 'C',
    explanation: '미주: chú thích cuối tài liệu (hoặc phần, tùy thiết lập).'
  },
  {
    id: 'b2_mc_06', set: 2, type: 'mc', sectionLabel: '객관식', numLabel: '06 / 10',
    question: '글을 입력할 때 문단의 첫 줄만 오른쪽으로 들어가도록 하려면 무엇을 설정합니까?',
    options: [
      { key: 'A', text: '왼쪽 정렬' },
      { key: 'B', text: '첫 줄 들여쓰기' },
      { key: 'C', text: '줄 나누기' },
      { key: 'D', text: '글자 밑줄' }
    ],
    answer: 'B',
    explanation: '첫 줄 들여쓰기: thụt dòng đầu.'
  },
  {
    id: 'b2_mc_07', set: 2, type: 'mc', sectionLabel: '객관식', numLabel: '07 / 10',
    question: '문서에서 특정 단어를 검색하려고 합니다. 알맞은 단축키는 무엇입니까?',
    options: [
      { key: 'A', text: 'Ctrl + F' },
      { key: 'B', text: 'Ctrl + P' },
      { key: 'C', text: 'Ctrl + S' },
      { key: 'D', text: 'Ctrl + C' }
    ],
    answer: 'A',
    explanation: 'Ctrl+F: tìm kiếm.'
  },
  {
    id: 'b2_mc_08', set: 2, type: 'mc', sectionLabel: '객관식', numLabel: '08 / 10',
    question: '그림이 글자 위에 겹쳐 보이도록 하려면 어떤 배치 방식이 알맞습니까?',
    options: [
      { key: 'A', text: '글 뒤로' },
      { key: 'B', text: '세로 정렬' },
      { key: 'C', text: '쪽 나누기' },
      { key: 'D', text: '글 앞으로' }
    ],
    answer: 'D',
    explanation: '글 앞으로: ảnh ở phía trước văn bản.'
  },
  {
    id: 'b2_mc_09', set: 2, type: 'mc', sectionLabel: '객관식', numLabel: '09 / 10',
    question: '한 문서에서 제목 스타일의 글꼴을 바꾸고 싶습니다. 무엇을 수정합니까?',
    options: [
      { key: 'A', text: '스타일 설정' },
      { key: 'B', text: '차트 데이터' },
      { key: 'C', text: '책갈피 이름' },
      { key: 'D', text: '편집 용지' }
    ],
    answer: 'A',
    explanation: '스타일 설정 dùng để chỉnh định dạng style.'
  },
  {
    id: 'b2_mc_10', set: 2, type: 'mc', sectionLabel: '객관식', numLabel: '10 / 10',
    question: '주간 판매량을 비교하기 위해 막대 모양으로 데이터를 표현하고 싶습니다. 알맞은 기능은 무엇입니까?',
    options: [
      { key: 'A', text: '하이퍼링크' },
      { key: 'B', text: '각주' },
      { key: 'C', text: '차트' },
      { key: 'D', text: '글머리표' }
    ],
    answer: 'C',
    explanation: '차트: biểu đồ.'
  },

  // BỘ 2: 주관식 (2 câu)
  {
    id: 'b2_essay_01', set: 2, type: 'essay', sectionLabel: '주관식', numLabel: '01 / 02',
    question: '한컴오피스에서 사용되는 차트 종류를 네 가지 쓰고, 그중 하나의 용도를 설명하세요.',
    modelAnswer: '세로 막대형, 가로 막대형, 꺾은선형, 원형 차트. 예: 원형 차트는 전체에서 각 항목이 차지하는 비율을 나타낸다.',
    rubric: '0,25 điểm: nêu bốn dạng biểu đồ. 0,25 điểm: nêu đúng công dụng của một dạng.'
  },
  {
    id: 'b2_essay_02', set: 2, type: 'essay', sectionLabel: '주관식', numLabel: '02 / 02',
    question: '각주와 미주의 차이를 설명하고, 각각 어떤 경우에 사용하면 좋은지 쓰세요.',
    modelAnswer: '각주는 해당 페이지 아래쪽에 표시되어 용어 설명 등에 편리하다. 미주는 문서 또는 구역의 끝에 표시되어 여러 주석을 한곳에 정리할 때 편리하다.',
    rubric: 'Mỗi khái niệm nêu đúng vị trí và tình huống phù hợp: 0,25 điểm.'
  }
];
