console.log("Video 34");

const tinhTrungBinh = (toan, van, anh) => {
    return (toan + van + anh) / 3;
}

const xepLoai = (diemTB) => {
    if (diemTB >= 9) {
        return "Xuất sắc";
    }
    else if (diemTB >= 8) {
        return "Giỏi";
    }
    else if (diemTB >= 6.5) {
        return "Khá";
    }
    else {
        return "Trung bình";
    }
}

const toan = 9;
const van = 8;
const anh = 7;

const diemTB = tinhTrungBinh(toan, van, anh);
const xeploai = xepLoai(diemTB);

console.log(`Điểm trung bình: ${diemTB}`);
console.log(`Xếp loại: ${xeploai}`);