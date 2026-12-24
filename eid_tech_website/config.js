// روابط التنزيل — عدّلها هنا بس لو رفعت البرامج على مكان تاني (زي GitHub Releases)
window.EIDTECH_DOWNLOADS = {
  supermarket: "downloads/EidTech-Supermarket.zip",
  pharmacy: "downloads/EidTech-Pharmacy.zip"
};
document.querySelectorAll("[data-download]").forEach(function (a) {
  var key = a.getAttribute("data-download");
  if (window.EIDTECH_DOWNLOADS[key]) a.href = window.EIDTECH_DOWNLOADS[key];
});
