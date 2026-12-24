(function () {
  const style = document.createElement("style");
  style.textContent =
    'body.nurse #stockBox > :not([onclick="logout()"]):not(a) { display: none; }' +
    'body.nurse [onclick="move(\'transfer_stock\')"], body.nurse #form > p { display: none; }';
  document.head.appendChild(style);

  let last = null;
  async function check() {
    let token = null;
    try { token = sessionStorage.getItem("shiToken"); } catch (e) {}
    if (token === last) return;
    last = token;
    document.body.classList.remove("nurse");
    if (!token) return;
    try {
      const response = await fetch("https://gewvbdfqtzspylkvgton.supabase.co/rest/v1/staff?select=role", {
        headers: { apikey: "sb_publishable_CHkDnKY-jxkMXmQHLQRJjA_eOAG-KJ1", Authorization: "Bearer " + token }
      });
      if (!response.ok) return;
      const me = await response.json();
      if (me.length && me[0].role === "nurse") document.body.classList.add("nurse");
    } catch (e) {
      last = null;
    }
  }
  check();
  setInterval(check, 1000);
})();
