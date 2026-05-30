Stage 1:
we will maintain the top 12 efficiently the notification with the help of map in the put which checks the condition and also the filter in the delete


Stage 2:

i would choose database which is more accurate and process for large number dbms postgree or mysql will be suitable for such large data.
as the data  increase volume increasea and so the get and post method gets slow down so in order to solve this problem we will use await fetch with a time to reduce the fetch time.

SELECT * FROM notifications
WhERE notificationID > 10
GROUP BY notifications
ORDER BY  notification DESC




STAGE 3:

no,yes it a bit slow for data such as 5 lakhs notification and to maintain it we need queue.Adding index on every column will increase the memory and storage and so the time to access will increase.
SELECT * FROM students
WHERE notification is NULL
GROUP BY student
HAVING placement_notification <7
ORDER BY notification DESC 
LIMIT 7

stage 4:
If the db is getting overwhelmed causing a bad user experience then we need to improve out get and post fucntions in the backend

stage 5:
if the 200 calls failed we will stop sending the send email and fix the issue.Yes i will redesign it to be reliable and fast.
Yes sending the mail and saving in the db has to be reliable and fast 
function notify_all(student_ids : array, message:string):
for student_id in student_ids:
  send_email(student_id,msg)
  push_to_app(student_id,msg)
  save_to_app(student_id,msg)
  



