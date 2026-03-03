let squad = [
  {
    id: 1,
    name: "messi",
    position: "Tiền đạo",
    age: 25,
    transferValue: 400,
    weakFoot: 4,
  },
  {
    id: 2,
    name: "ronaldo",
    position: "Tiền đạo",
    age: 30,
    transferValue: 450,
    weakFoot: 3,
  },
  {
    id: 3,
    name: "kaka",
    position: "Tiền vệ",
    age: 34,
    transferValue: 350,
    weakFoot: 3,
  },
  {
    id: 4,
    name: "haaland",
    position: "Tiền đạo",
    age: 26,
    transferValue: 200,
    weakFoot: 3,
  },
  {
    id: 5,
    name: "dembele",
    position: "Tiền vệ",
    age: 25,
    transferValue: 385,
    weakFoot: 5,
  },
];
// case1
const readAll = () => {
  if (squad.length === 0) {
    alert("Danh sách trống!");
    return;
  }

  let output = "===== danh sách cầu thủ =====\n";
  squad.forEach((p) => {
    output += `id:${p.id} | name:${p.name} | position:${p.position} | age:${p.age} | transferValue:${p.transferValue} triệu € | weakFoot:${p.weakFoot}\n`;
  });

  function addInformation() {
    let addID = +prompt("nhập id: ");

    if (squad.some((p) => p.id === addID)) {
      alert("ID đã tồn tại!");
      return;
    }

    let addName = prompt("nhập tên cầu thủ: ").trim();
    if (squad.some((p) => p.name.toLowerCase() === addName.toLowerCase())) {
      alert("Tên đã tồn tại!");
      return;
    }

    let addPosition = prompt("nhập vị trí : ");
    let validPosition = ["Thủ môn", "Hậu vệ", "Tiền vệ", "Tiền đạo"];
    if (!validPosition.includes(addPosition)) {
      alert("Vị trí không hợp lệ!");
      return;
    }

    let addAge = +prompt("nhập tuổi (16-41): ");
    if (isNaN(addAge) || addAge < 16 || addAge > 41) {
      alert("Tuổi không hợp lệ!");
      return;
    }

    let addTransferValue = +prompt("nhập giá trị chuyển nhượng (>=0): ");
    if (isNaN(addTransferValue) || addTransferValue < 0) {
      alert("giá trị không hợp lệ!");
      return;
    }

    let addWeakFoot = +prompt("độ thuận chân trái (0-5): ");
    if (!Number.isInteger(addWeakFoot) || addWeakFoot < 0 || addWeakFoot > 5) {
      alert("không hợp lệ!");
      return;
    }

    let newSquad = {
      id: addID,
      name: addName,
      position: addPosition,
      age: addAge,
      transferValue: addTransferValue,
      weakFoot: addWeakFoot,
    };

    squad.push(newSquad);
    alert("thêm cầu thủ thành công!!!");
  }
};

function deleteSquad() {
  let findName = prompt("nhập tên cầu thủ muốn xoá: ").trim().toLowerCase();

  let index = squad.findIndex((p) => p.name.toLowerCase() === findName);

  if (index === -1) {
    alert("không tìm thấy cầu thủ!");
    return;
  }

  let choose = prompt("xác nhận xoá cầu thủ này (có/không): ");

  if (choose.toLowerCase() === "có") {
    squad.splice(index, 1);
    alert("đã xoá thành công!");
  } else {
    alert("huỷ xoá!");
  }
}

function updatePlayer() {
  let findName = prompt("nhập tên cầu thủ cần cập nhật: ").trim().toLowerCase();

  let player = squad.find((p) => p.name.toLowerCase() === findName);

  if (!player) {
    alert("Không tìm thấy cầu thủ!");
    return;
  }

  let newAge = prompt("nhập tuổi mới (Enter để bỏ qua): ");
  if (newAge !== "") {
    newAge = +newAge;
    if (isNaN(newAge) || newAge < 16 || newAge > 41) {
      alert("tuổi không hợp lệ!");
      return;
    }
    player.age = newAge;
  }

  let newValue = prompt("nhập giá trị mới (Enter để bỏ qua): ");
  if (newValue !== "") {
    newValue = +newValue;
    if (isNaN(newValue) || newValue < 0) {
      alert("giá trị không hợp lệ!");
      return;
    }
    player.transferValue = newValue;
  }

  let newWeak = prompt("nhập weakFoot mới (Enter để bỏ qua): ");
  if (newWeak !== "") {
    newWeak = +newWeak;
    if (!Number.isInteger(newWeak) || newWeak < 0 || newWeak > 5) {
      alert("WeakFoot không hợp lệ!");
      return;
    }
    player.weakFoot = newWeak;
  }

  alert("Đã cập nhật thành công!");
}

function searchPlayer() {
  let option = +prompt(
    "1. Tìm theo tên\n2. Tìm theo giá trị chuyển nhượng >= X",
  );

  if (option === 1) {
    let keyword = prompt("nhập tên cần tìm: ").toLowerCase();

    let result = squad.filter((p) => p.name.toLowerCase().includes(keyword));

    if (result.length === 0) {
      alert("Không tìm thấy!");
      return;
    }

    let output = "";
    result.forEach((p) => {
      output += `id:${p.id} | name:${p.name} | value:${p.transferValue} triệu €\n`;
    });

    alert(output);
  }

  if (option === 2) {
    let value = +prompt("nhập giá trị X: ");

    let result = squad.filter((p) => p.transferValue >= value);

    if (result.length === 0) {
      alert("Không tìm thấy!");
      return;
    }

    let output = "";
    result.forEach((p) => {
      output += `id:${p.id} | name:${p.name} | value:${p.transferValue} triệu €\n`;
    });

    alert(output);
  }
}

function filterByPosition() {
  let pos = prompt("nhập vị trí (Thủ môn, Hậu vệ, Tiền vệ, Tiền đạo): ");

  let validPosition = [
    "Thủ môn",
    "Hậu vệ",
    "Tiền vệ",
    "Tiền đạo",
    "Trung vệ",
    "Tiền đạo cánh",
    "Hậu vệ cánh",
  ];

  if (!validPosition.includes(pos)) {
    alert("Vị trí không hợp lệ!");
    return;
  }

  let result = squad.filter((p) => p.position === pos);

  if (result.length === 0) {
    alert("cầu thủ ở vị trí này đang trống");
    return;
  }

  let total = result.reduce((sum, p) => sum + p.transferValue, 0);

  let output = "";
  result.forEach((p) => {
    output += `${p.name} - ${p.transferValue} triệu €\n`;
  });

  alert(output);
  alert(`Tổng giá trị vị trí ${pos}: ${total} triệu €`);
}

function arrangeTheSquad() {
  let arrTheSq = +prompt("1.giá trị chuyển nhượng\n2.tuổi tăng dần");
  if (arrTheSq === 1) {
  } else {
  }
}

function statistics() {
  let total = squad.reduce((sum, p) => sum + p.transferValue, 0);

  let has100 = squad.some((p) => p.transferValue >= 100);

  let allWeakFood2 = squad.every((p) => p.weakFoot >= 2);

  alert(`Tổng giá trị đội hình hiện tại là: ${total} triệu €`);
  alert(
    has100 ? "Có cầu thủ >= 100 triệu €" : "Không có cầu thủ >= 100 triệu €",
  );
  alert(
    allWeakFood2 ? "Tất cả cầu thủ weakFoot >= 2" : "Có cầu thủ weakFoot < 2",
  );
}

let choice;
do {
  choice = +prompt(
    "----QUẢN LÝ ĐỘI HÌNH CẦU THỦ NGOẠI HẠNG ANH---- \n" +
      "1.xem toàn bộ danh sách cầu thủ.\n" +
      "2.thêm cầu thủ mới\n" +
      "3.xoá cầu thủ \n" +
      "4.cập nhập thông tin cầu thủ\n" +
      "5.tìm kiếm cầu thủ\n" +
      "6.lọc cầu thủ theo vị trí\n" +
      "7.sắp xếp danh sách cầu thủ\n" +
      "8.thống kê đội bóng\n" +
      "0.thoát chương trình",
  );

  switch (choice) {
    case 1:
      readAll();
      break;
    case 2:
      addInformation();
      break;
    case 3:
      deleteSquad();
      break;
    case 4:
      updatePlayer();
      break;
    case 5:
      searchPlayer();
      break;
    case 6:
      filterByPosition();
      break;
    case 7:
      arrangeTheSquad();
      break;
    case 8:
      statistics();
      break;
    case 0:
      alert("cám ơn đã sử dụng. đang thoát chương trình!!!");
      break;
    default:
      alert("nhập lựa chọn (0-8)");
  }
} while (choice !== 0);
