Here's the ranked order:

/api/auth
/api/users
/api/profile
/api/posts
/api/contact
/api/events
/users (Chatkit user creation)
/authenticate (Chatkit authentication)


ContactUs Model:

Fields: name, email, type_of_user, message.
This is a simple model without any references to other models.
Events Model:

Fields: name, organizer, type, information, longitude, latitude, attendees, pay, address, Details, Capacity, Age, status.
Relationships:
organizer references the User model.
attendees references multiple User models.
Post Model:

Fields: user, text, name, avatar, likes, comments, date.
Relationships:
user references the User model.
likes references multiple User models.
comments.user references the User model.
Profile Model:

Fields: user, company, website, location, status, skills, bio, githubusername, experience, education, social, date.
Relationships:
user references the User model.
User Model:

Fields: name, email, password, avatar, date, type_of_user, resetPasswordToken, question1, answer1, question2, answer2, activityname, likes, venuename, Waitinglistevent, timeslot.
Relationships:
likes references the Events model.
Venues Model:

Fields: name, type, information, longitude, latitude, TimeslotOne, TimeslotTwo, TimeslotThree, address, Rating, UsersWhoRated, RatingRaw.
No direct references to other models.
Waitlist Model:

Fields: activityname, listuser.
No direct references to other models.
Relationships Summary:
User references Events and Post models.
Events references User model.
Post references User model.
Profile references User model.

User
 ├── has many Posts (referenced by user field in Post)
 ├── has many Likes (referenced by likes field in Post)
 ├── has many Comments (referenced by comments field in Post)
 ├── has many Events (referenced by organizer field in EventsSchema)
 ├── has many Venues (referenced by UsersWhoRated field in VenuesSchema)
 ├── has many Waitinglistevent (stored in Waitinglistevent array)
 └── has many Likes (referenced by likes field in EventsSchema)

Post
 ├── belongs to User (referenced by user field in Post)
 └── has many Comments (referenced by comments field in Post)

Comment
 ├── belongs to User (referenced by user field in Comment)
 └── belongs to Post (embedded in comments array in Post)

Event
 ├── belongs to User (referenced by organizer field in Event)
 └── has many Attendees (referenced by attendees field in Event)

Venue
 ├── has many Users (referenced by UsersWhoRated field in Venue)
 └── has many Ratings (stored in Rating field in Venue)

Waitlist
 ├── has many Users (referenced by listuser field in Waitlist)
 └── belongs to Event (referenced by activityname field in Waitlist)

 
