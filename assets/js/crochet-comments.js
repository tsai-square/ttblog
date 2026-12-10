(() => {
  const SUPABASE_URL = "https://ybrtkgmrrertrncgywxl.supabase.co";
  const SUPABASE_KEY = "sb_publishable_L4uzTtcGPG5A5yxLjBtCxA_bchhpS7Z";
  const tableUrl = SUPABASE_URL + "/rest/v1/crochet_comments";
  const form = document.getElementById("crochet-comment-form");
  const accountInput = document.getElementById("crochet-account");
  const messageInput = document.getElementById("crochet-message");
  const status = document.getElementById("crochet-status");
  const list = document.getElementById("crochet-comment-list");
  const headers = {
    apikey: SUPABASE_KEY,
    Authorization: "Bearer " + SUPABASE_KEY,
    "Content-Type": "application/json"
  };

  function showStatus(message, isError) {
    status.textContent = message;
    status.classList.toggle("is-error", Boolean(isError));
  }

  function renderComments(comments) {
    list.replaceChildren();
    if (!comments.length) {
      const empty = document.createElement("p");
      empty.className = "crochet-empty";
      empty.textContent = "目前還沒有留言，歡迎留下第一則留言。";
      list.append(empty);
      return;
    }
    comments.forEach(comment => {
      const item = document.createElement("article");
      item.className = "crochet-comment";
      const meta = document.createElement("div");
      meta.className = "crochet-comment-meta";
      const account = document.createElement("strong");
      account.textContent = comment.social_account;
      const date = document.createElement("time");
      date.dateTime = comment.created_at;
      date.textContent = new Date(comment.created_at).toLocaleString("zh-TW", {
        year: "numeric", month: "2-digit", day: "2-digit",
        hour: "2-digit", minute: "2-digit"
      });
      const body = document.createElement("p");
      body.className = "crochet-comment-body";
      body.textContent = comment.content;
      meta.append(account, date);
      item.append(meta, body);
      list.append(item);
    });
  }

  async function loadComments() {
    try {
      const response = await fetch(tableUrl + "?select=id,social_account,content,created_at&order=created_at.desc&limit=100", {
        headers: { apikey: SUPABASE_KEY, Authorization: "Bearer " + SUPABASE_KEY }
      });
      if (!response.ok) throw new Error("留言讀取失敗");
      renderComments(await response.json());
    } catch (error) {
      list.textContent = "目前無法載入留言，請稍後再試。";
    }
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    const account = accountInput.value.trim().replace(/^@+/, "");
    const content = messageInput.value.trim();
    if (!/^[A-Za-z0-9._]{1,30}$/.test(account)) {
      showStatus("請輸入有效的 IG／Threads 帳號（英數字、底線或句點，最多 30 字）。", true);
      accountInput.focus();
      return;
    }
    if (!content || content.length > 1000) {
      showStatus("留言內容請填寫 1 至 1000 個字。", true);
      messageInput.focus();
      return;
    }
    const submit = form.querySelector('button[type="submit"]');
    submit.disabled = true;
    showStatus("留言送出中……", false);
    try {
      const response = await fetch(tableUrl, {
        method: "POST",
        headers: { ...headers, Prefer: "return=minimal" },
        body: JSON.stringify({ social_account: "@" + account, content })
      });
      if (!response.ok) {
        let detail = "";
        try { detail = (await response.json()).message || ""; } catch (_) {}
        if (/unsafe|blocked|攻擊|違規/i.test(detail)) {
          throw new Error("留言包含不適當內容，請修改後再送出。");
        }
        throw new Error("留言送出失敗，請確認資料庫設定或稍後再試。");
      }
      form.reset();
      showStatus("留言已送出，謝謝你的分享！", false);
      await loadComments();
    } catch (error) {
      showStatus(error.message || "發生錯誤，請稍後再試。", true);
    } finally {
      submit.disabled = false;
    }
  });

  loadComments();
})();