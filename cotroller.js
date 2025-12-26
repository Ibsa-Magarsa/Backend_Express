/* Home */
exports.home = (req, res) => {
  res.json({
    message: "Welcome to the Express MVC Server",
  });
};

/* About */
exports.about = (req, res) => {
  res.json({
    message: "This is a simple Express.js backend using MVC pattern",
  });
};

/* Contact */
exports.contact = (req, res) => {
  res.json({
    email: "contact@example.com",
    phone: "+251-000-000-000",
  });
};

/* Dynamic data (time) */
exports.getTime = (req, res) => {
  res.json({
    currentTime: new Date().toLocaleTimeString(),
  });
};

/* POST – JSON echo with validation (Bonus) */
exports.echoData = (req, res) => {
  const data = req.body;

  if (!data || Object.keys(data).length === 0) {
    return res.status(400).json({
      success: false,
      message: "No JSON data provided",
    });
  }

  res.json({
    success: true,
    receivedData: data,
  });
};
