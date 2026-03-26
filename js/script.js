let khachHang = [];

function themKH() {
  let ten = document.getElementById("ten").value;

  khachHang.push({ ten: ten });

  console.log(khachHang);
}
let phongList = [];

function themPhong() {
    let phong = {
        maphong: document.getElementById("maphong").value,
        loaiphong: document.getElementById("loaiphong").value,
        giaphong: document.getElementById("giaphong").value,
        trangthai: document.getElementById("trangthai").value
    };

    phongList.push(phong);
    hienThiPhong();
}

function hienThiPhong() {
    let table = document.getElementById("dsPhong");
    table.innerHTML = "";

    phongList.forEach(p => {
        table.innerHTML += `
            <tr>
                <td>${p.maphong}</td>
                <td>${p.loaiphong}</td>
                <td>${p.giaphong}</td>
                <td>${p.trangthai}</td>
            </tr>
        `;
    });
}

let khList = [];

function themKH() {
    let kh = {
        makh: document.getElementById("makh").value,
        tenkh: document.getElementById("tenkh").value,
        sdt: document.getElementById("sdt").value,
        cccd: document.getElementById("cccd").value
    };

    khList.push(kh);
    hienThiKH();
}

function hienThiKH() {
    let table = document.getElementById("dsKH");
    table.innerHTML = "";

    khList.forEach(k => {
        table.innerHTML += `
            <tr>
                <td>${k.makh}</td>
                <td>${k.tenkh}</td>
                <td>${k.sdt}</td>
                <td>${k.cccd}</td>
            </tr>
        `;
    });
}

let datPhongList = [];

function datPhong() {
    let dp = {
        madat: document.getElementById("madat").value,
        makh: document.getElementById("makh_dp").value,
        maphong: document.getElementById("maphong_dp").value,
        ngaynhan: document.getElementById("ngaynhan").value,
        ngaytra: document.getElementById("ngaytra").value
    };

    datPhongList.push(dp);
    hienThiDP();
}

function hienThiDP() {
    let table = document.getElementById("dsDP");
    table.innerHTML = "";

    datPhongList.forEach(d => {
        table.innerHTML += `
            <tr>
                <td>${d.madat}</td>
                <td>${d.makh}</td>
                <td>${d.maphong}</td>
                <td>${d.ngaynhan}</td>
                <td>${d.ngaytra}</td>
            </tr>
        `;
    });
}

let hoaDonList = [];

function themHD() {
    let hd = {
        ma: document.getElementById("mahd").value,
        madat: document.getElementById("madat_hd").value,
        tong: document.getElementById("tongtien").value
    };

    hoaDonList.push(hd);
    hienThiHD();
}

function hienThiHD() {
    let table = document.getElementById("dsHD");
    table.innerHTML = "";

    hoaDonList.forEach(h => {
        table.innerHTML += `
            <tr>
                <td>${h.ma}</td>
                <td>${h.madat}</td>
                <td>${h.tong}</td>
            </tr>
        `;
    });
}