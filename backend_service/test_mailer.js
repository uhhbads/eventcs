const nodemailer = require('nodemailer');

// Create a test account
nodemailer.createTestAccount((err, account) => {
  if (err) {
    console.error('Failed to create a testing account:', err);
    return;
  }

  // Create a transporter object using the default SMTP transport
  let transporter = nodemailer.createTransport({
    host: 'smtp.ethereal.email',
    port: 587,
    secure: false, // true for 465, false for other ports
    auth: {
      user: account.user, // generated ethereal user
      pass: account.pass, // generated ethereal password
    },
  });

  // Set up the email data
  let mailOptions = {
    from: '"Test Sender" <rejicapoquian81@gmail.com>', // sender address
    to: 'rejicapoquian81@gmail.com', // list of receivers
    subject: 'Hello', // Subject line
    text: 'Hello world?', // plain text body
    html: '<b>Hello world?</b>', // html body
  };

  // Send mail with the defined transport object
  transporter.sendMail(mailOptions, (error, info) => {
    if (error) {
      return console.log('Error while sending email:', error);
    }
    console.log('Message sent: %s', info.messageId);
    console.log('Preview URL: %s', nodemailer.getTestMessageUrl(info));
  });
});
