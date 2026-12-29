app.get("/create", function(req, res) {
  await stu.save();
});
