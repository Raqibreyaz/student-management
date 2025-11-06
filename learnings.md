- mysql gives DATE only but javascript's Date adds time in it

- it is a good practice to create db connection in separate file and import the connection var from there(sql + nosql)

- nodejs doesnt give a 'body' prop for the receiving data, we need to receive the stream data using events(on('data'), on('end'), on('error'))

- rollno field should be unique but under a class, instead of creating a separate table for class i've added a composite key constraint (rollno,class)

- how to create new columns as result in a query ? like avg and total marks while fetching marks of students from table => by directly doing the operation and using AS to specify column_name
ex: ((hindi + english + maths) / 3) AS percentage

- how to use the above query in case of joins ? => by joining on basis of student id
ex: SELECT *, ((m.hindi + m.english + m.maths) / 3) AS percentage FROM student s JOIN marks m ON s.id = m.student_id

- to get decimal numbers from instead of decimal number string, check the decimalNumbers prop in createConnection, as it returns decimal number as string