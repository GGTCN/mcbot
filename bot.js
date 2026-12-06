const http = require('http');
http.createServer((req, res) => {
  res.write('Bot is running!');
  res.end();
}).listen(process.env.PORT || 3000);



const bedrock = require('bedrock-protocol');

const client = bedrock.createClient({
  host: 'eason67.aternos.me', // 例如 eason67.aternos.me
  port: 19132,             // 例如 12345 (請從 Aternos 面板確認)
  username: 'AFK_Bot',             // 機器人在遊戲中的名字
  offline: true                    // 基岩版離線模式
});

client.on('spawn', () => {
  console.log('✅ 機器人已成功連線並加入基岩版伺服器！');
  
  // 每隔 30 秒自動執行防踢跳躍動作
  setInterval(() => {
    if (client.entity) {
      client.write('player_auth_input', {
        pitch: 0,
        yaw: 0,
        position: client.entity.position,
        move_vector: { x: 0, z: 0 },
        head_yaw: 0,
        input_data: ['jump'],
        input_permission_mask: 0,
        player_action: { action: 'start_sprint', target: { x: 0, y: 0, z: 0 }, face: 0 }
      });
      console.log('🔄 機器人執行防踢動作');
    }
  }, 30000);
});

client.on('error', (err) => {
  console.log('❌ 發生錯誤:', err);
});

client.on('close', () => {
  console.log('⚠️ 機器人已斷線，5 秒後嘗試重新連線...');
  setTimeout(() => {
    process.exit(1); // 讓雲端平台自動重啟程式
  }, 5000);
});
