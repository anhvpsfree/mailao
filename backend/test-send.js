const nodemailer = require('nodemailer');

// We are sending this to our own local SMTP server on port 2525
let transporter = nodemailer.createTransport({
    host: 'localhost',
    port: 2525,
    secure: false, 
    tls: {
        rejectUnauthorized: false
    }
});

async function sendTestEmail() {
    // Lấy địa chỉ email từ command line argument (nếu có), nếu không thì tạo ngẫu nhiên
    let toAddress = process.argv[2];
    
    if (!toAddress) {
        const randomUser = Math.random().toString(36).substring(2, 8);
        toAddress = `${randomUser}@gmail.com.vxx`;
    }

    try {
        let info = await transporter.sendMail({
            from: '"Tris Fan" <fan@example.com>',
            to: toAddress,
            subject: "Thư xác nhận từ vũ trụ mail ảo 🚀",
            text: "Hello! Đây là thư test từ hệ thống. Nếu bạn đọc được dòng này, hệ thống mail ảo của bạn đang hoạt động hoàn hảo!",
            html: `
                <div style="font-family: sans-serif; padding: 20px; background-color: #1a1a1a; color: #fff; border-radius: 10px;">
                    <h2 style="color: #4CAF50;">🎉 Chúc mừng Tris!</h2>
                    <p>Hệ thống Mail Ảo của bạn đã nhận được thư thành công qua cổng 2525.</p>
                    <p>Địa chỉ nhận: <strong>${toAddress}</strong></p>
                    <hr style="border-color: #333; margin: 20px 0;">
                    <p style="font-size: 12px; color: #888;">Powered by ENI & Node.js</p>
                </div>
            `
        });

        console.log(`✅ Đã gửi thư test đến: ${toAddress}`);
        console.log("Response:", info.response);
    } catch (error) {
        console.error("❌ Lỗi khi gửi thư:", error);
    }
}

sendTestEmail();
