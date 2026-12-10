(function () {
  const SUPABASE_URL = 'https://ybrtkgmrrertrncgywxl.supabase.co';
  const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_L4uzTtcGPG5A5yxLjBtCxA_bchhpS7Z';
  const BLOCKED = [
    /去死|死全家|人身攻擊|垃圾人|廢物|婊子|賤人|白痴|智障|腦殘|操你|幹你|殺了你|弄死你|威脅|霸凌|羞辱/i,
    /doxx|doxing|人肉搜索|肉搜|釣魚網站|木馬程式|勒索病毒|植入後門|竊取密碼|盜取帳號|破解帳號|暴力破解|sql[\\s_-]*injection|xss|csrf|rce|ddos|exploit|payload|shellcode|keylogger|惡意程式|惡意軟體/i
  ];

  document.addEventListener('DOMContentLoaded', async function () {
    const form = document.getElementById('comment-form');
    if (!form || !window.supabase) return;
    const status = document.getElementById('comment-status');
    const list = document.getElementById('comments-list');
    const submit = form.querySelector('[type="submit"]');
    const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);

    function showStatus(message, isError) {
      status.textContent = message;
      status.classList.toggle('is-error', Boolean(isError));
    }
    function renderComments(rows) {
      list.replaceChildren();
      if (!rows || rows.length === 0) {
        const empty = document.createElement('p');
        empty.className = 'comments-empty';
        empty.textContent = '目前還沒有留言，歡迎留下第一則留言。';
        list.append(empty);
        return;
      }
      rows.forEach(function (row) {
        const item = document.createElement('article');
        item.className = 'comment-item';
        const account = document.createElement('p');
        account.className = 'comment-account';
        account.textContent = row.social_account;
        const body = document.createElement('p');
        body.className = 'comment-body';
        body.textContent = row.content;
        const time = document.createElement('time');
        time.className = 'comment-time';
        time.dateTime = row.created_at;
        time.textContent = new Date(row.created_at).toLocaleString('zh-TW');
        item.append(account, body, time);
        list.append(item);
      });
    }
    async function loadComments() {
      const { data, error } = await db.from('crochet_comments')
        .select('id,social_account,content,created_at')
        .order('created_at', { ascending: false }).limit(100);
      if (error) {
        list.textContent = '留言暫時無法載入，請稍後再試。';
        return;
      }
      renderComments(data);
    }
    form.addEventListener('submit', async function (event) {
      event.preventDefault();
      const account = form.elements.social_account.value.trim();
      const content = form.elements.content.value.trim();
      if (!account || !content) {
        showStatus('IG／Threads 帳號和留言內容都必須填寫。', true);
        return;
      }
      if (BLOCKED.some(function (pattern) { return pattern.test(content); })) {
        showStatus('留言含有不允許的攻擊或人身攻擊內容，請修改後再送出。', true);
        return;
      }
      submit.disabled = true;
      showStatus('留言送出中…', false);
      const { error } = await db.from('crochet_comments').insert({ social_account: account, content: content });
      submit.disabled = false;
      if (error) {
        showStatus(error.message && /不允許|攻擊|人身/i.test(error.message)
          ? error.message : '留言送出失敗，請稍後再試。請確認 Supabase SQL 設定已完成。', true);
        return;
      }
      form.reset();
      showStatus('留言已送出，謝謝你！', false);
      await loadComments();
    });
    await loadComments();
  });
})();
