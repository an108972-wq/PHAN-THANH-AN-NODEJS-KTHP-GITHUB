
const app = require('../app');
const http = require('http');

const DEFAULT_PORT = parseInt(process.env.PORT, 10) || 3000;
const MAX_PORT = DEFAULT_PORT + 5;

const startServer = (port) => {
    app.set('port', port);
    const server = http.createServer(app);

    server.listen(port, () => {
        console.log(`Server TravelMate đang chạy tại: http://localhost:${port}`);
        console.log(`Truy cập http://localhost:${port}/login để bắt đầu`);
    });

    server.on('error', (error) => {
        if (error.code === 'EADDRINUSE') {
            console.warn(`Port ${port} đã được sử dụng. Thử cổng ${port + 1}...`);
            if (port < MAX_PORT) {
                startServer(port + 1);
            } else {
                console.error('Không tìm được cổng trống trong phạm vi 5 cổng tiếp theo. Vui lòng tắt tiến trình khác.');
                process.exit(1);
            }
        } else {
            console.error('Lỗi server:', error);
            process.exit(1);
        }
    });
};

startServer(DEFAULT_PORT);