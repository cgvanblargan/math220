var ptx_lunr_search_style = "textbook";
var ptx_lunr_docs = [
{
  "id": "front-colophon",
  "level": "1",
  "url": "front-colophon.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": ""
},
{
  "id": "preface",
  "level": "1",
  "url": "preface.html",
  "type": "Preface",
  "number": "",
  "title": "Preface",
  "body": " Preface  Each page of these notes goes with one lecture video. Here is how you should work through each page:  Watch the video at the top of the page.  Read through the typed notes below it. In each example, try the problem or read the outline of the steps first, and then open the solutions to see the details of the computations.  If you have a question, send it with the form at the bottom of the page.    At the end of each section, there are two sets of problems. Do them as you go! Practice Problems are not handed in, and they have full solutions. Homework is handed in, and the final answers are in the back of the book.  "
},
{
  "id": "subsec-linear-systems",
  "level": "1",
  "url": "subsec-linear-systems.html",
  "type": "Subsection",
  "number": "1.1.1",
  "title": "What is a Linear System?",
  "body": " What is a Linear System?  This video is probably a bit of a review, but it is important to go through it and make sure you understand all the terminology.    Watch this first. The notes from the video are typed up below.      Linear Equation   A linear equation in the variables is an equation that can be written in the form where and the coefficients are real numbers.    For example, is a linear equation with , , , and . We can have other variables besides , like and .   Which Equations are Linear?    Yes! We can rewrite it as . (The number is just a coefficient.)     Yep! The only thing different here is the names of the variables. We have and instead of and .     No, because is a product of variables.     Yes. It looks long, but at the end of the day we just have constants times variables, and we are adding up those terms! We can move all of the variables to one side to get the exact form in our definition: .     No, for two reasons. This has the square root of a variable, , and the cosine of a variable, .     System of Linear Equations   A system of linear equations (or a linear system ) is a collection of one or more linear equations involving the same variables, say .    For example, this is a system of linear equations:    Solutions   A solution of a linear system is a list of numbers that make each equation a true statement when the values are substituted for respectively.  The set of all possible solutions is called the solution set of the linear system.     Checking Solutions   Consider the system: Determine if the following are solutions.      The first coordinate goes with , the second with , and the third with . So we plug , , into both equations: Both equations are true, so yes , this is a solution.       The first equation gives , which is not . So no , this is not a solution. There is no need to check the second equation since it failed the first.       The first equation works, but the second does not: So no , this is not a solution. It satisfied one of the equations, but not all of them.  In this example, only the first point, , is a solution to the system.       Summary of Main Ideas    In a linear equation, each variable is only multiplied by a number. There are no products of variables, and nothing like the square root or cosine of a variable.  A solution of a linear system has to make every equation in the system true.       "
},
{
  "id": "video-subsec-linear-systems",
  "level": "2",
  "url": "subsec-linear-systems.html#video-subsec-linear-systems",
  "type": "Figure",
  "number": "1.1.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-linear-equation",
  "level": "2",
  "url": "subsec-linear-systems.html#def-linear-equation",
  "type": "Definition",
  "number": "1.1.2",
  "title": "Linear Equation.",
  "body": " Linear Equation   A linear equation in the variables is an equation that can be written in the form where and the coefficients are real numbers.   "
},
{
  "id": "ex-which-linear",
  "level": "2",
  "url": "subsec-linear-systems.html#ex-which-linear",
  "type": "Example",
  "number": "1.1.3",
  "title": "Which Equations are Linear?",
  "body": " Which Equations are Linear?    Yes! We can rewrite it as . (The number is just a coefficient.)     Yep! The only thing different here is the names of the variables. We have and instead of and .     No, because is a product of variables.     Yes. It looks long, but at the end of the day we just have constants times variables, and we are adding up those terms! We can move all of the variables to one side to get the exact form in our definition: .     No, for two reasons. This has the square root of a variable, , and the cosine of a variable, .   "
},
{
  "id": "def-linear-system",
  "level": "2",
  "url": "subsec-linear-systems.html#def-linear-system",
  "type": "Definition",
  "number": "1.1.4",
  "title": "System of Linear Equations.",
  "body": " System of Linear Equations   A system of linear equations (or a linear system ) is a collection of one or more linear equations involving the same variables, say .   "
},
{
  "id": "def-solution",
  "level": "2",
  "url": "subsec-linear-systems.html#def-solution",
  "type": "Definition",
  "number": "1.1.5",
  "title": "Solutions.",
  "body": " Solutions   A solution of a linear system is a list of numbers that make each equation a true statement when the values are substituted for respectively.  The set of all possible solutions is called the solution set of the linear system.   "
},
{
  "id": "ex-check-solutions",
  "level": "2",
  "url": "subsec-linear-systems.html#ex-check-solutions",
  "type": "Example",
  "number": "1.1.6",
  "title": "Checking Solutions.",
  "body": " Checking Solutions   Consider the system: Determine if the following are solutions.      The first coordinate goes with , the second with , and the third with . So we plug , , into both equations: Both equations are true, so yes , this is a solution.       The first equation gives , which is not . So no , this is not a solution. There is no need to check the second equation since it failed the first.       The first equation works, but the second does not: So no , this is not a solution. It satisfied one of the equations, but not all of them.  In this example, only the first point, , is a solution to the system.    "
},
{
  "id": "subsec-matrices",
  "level": "1",
  "url": "subsec-matrices.html",
  "type": "Subsection",
  "number": "1.1.2",
  "title": "Matrices",
  "body": " Matrices  Matrices are important for this course... it's the name of the course! It's very important you understand the notation here, as we will be using it a ton. The idea of an augmented matrix is introduced here.    Watch this first. The notes from the video are typed up below.      Matrix   A matrix is an ordered rectangular array of numbers, usually enclosed in parentheses or square brackets.  The size of a matrix is specified by the number of rows and the number of columns. An matrix has rows and columns.     Sizes of Matrices   What is the size of each matrix?          Rows first, then columns!           Entries of a Matrix   We use to denote the entry in the th row and th column of .    For example, if , then , , , and . Order is important here! The first index is the row, and the second index is the column, so and are different entries.  This gives us notation for a general matrix ( rows, columns): As we move across the first row, the first index is always , and the second index goes from up to . In the second row, the first index is always , and so on, until we get to the last entry, .   Matrices from linear systems  Consider the system: There are two matrices that go with this system:  The coefficient matrix of the linear system has just the coefficients in front of the variables. The columns go with the variables (column 1 for , and column 2 for ), and the rows go with the equations (row 1 for the first equation, and row 2 for the second):   The augmented matrix of the linear system also has the numbers on the right side of the equations, after the vertical bar:   The augmented matrix encodes all of the information in the linear system!    From an Augmented Matrix to a System   Write out a linear system corresponding to the augmented matrix:     There are two columns before the bar, so there are two variables, and . Each row gives one equation, and the numbers after the bar go on the right side of the equations: The last row really says . We can leave out the , since it disappears when we multiply by zero.      Summary of Main Ideas    Rows first, then columns: an matrix has rows and columns, and is in row , column .  An augmented matrix encodes all of the information in a linear system. Each row is an equation. Each column before the bar goes with a variable, and the last column has the numbers on the right side of the equations.       "
},
{
  "id": "video-subsec-matrices",
  "level": "2",
  "url": "subsec-matrices.html#video-subsec-matrices",
  "type": "Figure",
  "number": "1.1.7",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-matrix",
  "level": "2",
  "url": "subsec-matrices.html#def-matrix",
  "type": "Definition",
  "number": "1.1.8",
  "title": "Matrix.",
  "body": " Matrix   A matrix is an ordered rectangular array of numbers, usually enclosed in parentheses or square brackets.  The size of a matrix is specified by the number of rows and the number of columns. An matrix has rows and columns.   "
},
{
  "id": "ex-matrix-sizes",
  "level": "2",
  "url": "subsec-matrices.html#ex-matrix-sizes",
  "type": "Example",
  "number": "1.1.9",
  "title": "Sizes of Matrices.",
  "body": " Sizes of Matrices   What is the size of each matrix?          Rows first, then columns!         "
},
{
  "id": "def-entries",
  "level": "2",
  "url": "subsec-matrices.html#def-entries",
  "type": "Definition",
  "number": "1.1.10",
  "title": "Entries of a Matrix.",
  "body": " Entries of a Matrix   We use to denote the entry in the th row and th column of .   "
},
{
  "id": "subsec-matrices-9-2",
  "level": "2",
  "url": "subsec-matrices.html#subsec-matrices-9-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "coefficient matrix augmented matrix "
},
{
  "id": "ex-system-from-augmented",
  "level": "2",
  "url": "subsec-matrices.html#ex-system-from-augmented",
  "type": "Example",
  "number": "1.1.11",
  "title": "From an Augmented Matrix to a System.",
  "body": " From an Augmented Matrix to a System   Write out a linear system corresponding to the augmented matrix:     There are two columns before the bar, so there are two variables, and . Each row gives one equation, and the numbers after the bar go on the right side of the equations: The last row really says . We can leave out the , since it disappears when we multiply by zero.   "
},
{
  "id": "subsec-row-operations",
  "level": "1",
  "url": "subsec-row-operations.html",
  "type": "Subsection",
  "number": "1.1.3",
  "title": "Elementary Row Operations",
  "body": " Elementary Row Operations  Elementary row operations are things you've already done before with solving linear equations, but now it's formalized and applied to augmented matrices. Again, we will be using this material for the entire semester.    Watch this first. The notes from the video are typed up below.     There are three main operations we can perform to a linear system to obtain another linear system with the same solution set: replacement , scaling , and interchange .   Replacement    Row replacement replaces one row by the sum of itself and a multiple of another row. It is used to eliminate variables by creating zeros.    You've probably seen this in elimination before, just maybe not with this notation.   Replacement    Row 2 is replaced by row 2 minus two row 1 is denoted . Do this operation to the system and then to its augmented matrix.    We want to cancel out the . To do that, we multiply the first equation by to get , and add it to the second equation: The arrow in means that row 2 is replaced with something new. Row 2 is the only one that changes, so the first equation stays the same when we rewrite the system:   Here is the same example with the augmented matrix: We take row 1, multiply it by , and add it to row 2, : Notice that this is exactly the augmented matrix of the new system we found above!     Scaling    Scaling multiplies all entries in a row by a nonzero constant. It is used to solve for a single variable.    You've definitely done this a bunch of times already. We are basically just giving it a name. In the next example, we pick up with the system we got at the end of the last example.   Scaling    Divide row 2 by 11 is denoted or . Do this operation to the system and then to its augmented matrix.    Dividing both sides of by gives . Rewrite the system:   With the augmented matrix: Doing :      Interchange    Interchange swaps two rows. It is used to change the position of leading entries.    This is the simplest of the three. It might seem pointless at first, but we will use it a bunch later on, when we have an algorithm for solving linear systems.   Interchange    R1 is swapped with R2 is denoted . (The double arrow means the rows are swapping.) Do this operation to the system and then to its augmented matrix.    Rewrite the system with the equations in the other order:   With the augmented matrix: Doing :      Row Operations Can Be Undone  Every row operation can be undone by another row operation of the same type:  Replacement:  is undone by .  Scaling:  is undone by .  Interchange:  is undone by doing the same swap again, .  This is why row operations don't change the solution set: we can always get back to the system we started with!     Summary of Main Ideas    Replacement adds a multiple of one row to another row. We use it to create zeros.  Scaling multiplies a row by a nonzero number.  Interchange swaps two rows.  None of these change the solution set of the system.       "
},
{
  "id": "video-subsec-row-operations",
  "level": "2",
  "url": "subsec-row-operations.html#video-subsec-row-operations",
  "type": "Figure",
  "number": "1.1.12",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "subsec-row-operations-4",
  "level": "2",
  "url": "subsec-row-operations.html#subsec-row-operations-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "replacement scaling interchange "
},
{
  "id": "def-replacement",
  "level": "2",
  "url": "subsec-row-operations.html#def-replacement",
  "type": "Definition",
  "number": "1.1.13",
  "title": "Replacement.",
  "body": " Replacement    Row replacement replaces one row by the sum of itself and a multiple of another row. It is used to eliminate variables by creating zeros.   "
},
{
  "id": "ex-replacement",
  "level": "2",
  "url": "subsec-row-operations.html#ex-replacement",
  "type": "Example",
  "number": "1.1.14",
  "title": "Replacement.",
  "body": " Replacement    Row 2 is replaced by row 2 minus two row 1 is denoted . Do this operation to the system and then to its augmented matrix.    We want to cancel out the . To do that, we multiply the first equation by to get , and add it to the second equation: The arrow in means that row 2 is replaced with something new. Row 2 is the only one that changes, so the first equation stays the same when we rewrite the system:   Here is the same example with the augmented matrix: We take row 1, multiply it by , and add it to row 2, : Notice that this is exactly the augmented matrix of the new system we found above!   "
},
{
  "id": "def-scaling",
  "level": "2",
  "url": "subsec-row-operations.html#def-scaling",
  "type": "Definition",
  "number": "1.1.15",
  "title": "Scaling.",
  "body": " Scaling    Scaling multiplies all entries in a row by a nonzero constant. It is used to solve for a single variable.   "
},
{
  "id": "ex-scaling",
  "level": "2",
  "url": "subsec-row-operations.html#ex-scaling",
  "type": "Example",
  "number": "1.1.16",
  "title": "Scaling.",
  "body": " Scaling    Divide row 2 by 11 is denoted or . Do this operation to the system and then to its augmented matrix.    Dividing both sides of by gives . Rewrite the system:   With the augmented matrix: Doing :    "
},
{
  "id": "def-interchange",
  "level": "2",
  "url": "subsec-row-operations.html#def-interchange",
  "type": "Definition",
  "number": "1.1.17",
  "title": "Interchange.",
  "body": " Interchange    Interchange swaps two rows. It is used to change the position of leading entries.   "
},
{
  "id": "ex-interchange",
  "level": "2",
  "url": "subsec-row-operations.html#ex-interchange",
  "type": "Example",
  "number": "1.1.18",
  "title": "Interchange.",
  "body": " Interchange    R1 is swapped with R2 is denoted . (The double arrow means the rows are swapping.) Do this operation to the system and then to its augmented matrix.    Rewrite the system with the equations in the other order:   With the augmented matrix: Doing :    "
},
{
  "id": "rem-reverse-operations",
  "level": "2",
  "url": "subsec-row-operations.html#rem-reverse-operations",
  "type": "Remark",
  "number": "1.1.19",
  "title": "Row Operations Can Be Undone.",
  "body": " Row Operations Can Be Undone  Every row operation can be undone by another row operation of the same type:  Replacement:  is undone by .  Scaling:  is undone by .  Interchange:  is undone by doing the same swap again, .  This is why row operations don't change the solution set: we can always get back to the system we started with!  "
},
{
  "id": "subsec-exploring",
  "level": "1",
  "url": "subsec-exploring.html",
  "type": "Subsection",
  "number": "1.1.4",
  "title": "Exploring Solving a System with Row Operations",
  "body": " Exploring Solving a System with Row Operations  In this informal video, we try to understand how we can actually use augmented matrices and row operations in a helpful way. Ideas are formalized in later videos.    Watch this first. The notes from the video are typed up below.      Stopping at Echelon Form   Use the three elementary row operations to solve the linear system.     Step 1: Make a zero in the bottom left  Write the augmented matrix, and use a row operation to turn the into a .   The augmented matrix is We want to get rid of the . To cancel it out, we can multiply the above it by and add. So we do : This matrix is in something called echelon form. Don't worry about what that means yet. We will define it on the next page.     Step 2: Solve from the bottom up  What happens if we stop at echelon form? Turn the rows back into equations and solve.   Converting back to a linear system, the rows say and .  We can solve the bottom row first: , so .  Then we can solve the other row by subbing in : The solution is , .     This works, but we had to do some extra solving at the end. There is a better way!! We can keep going with row operations until the matrix just tells us the answer.   Going All the Way to Reduced Echelon Form   Solve the linear system using row operations.     Step 1: Get to echelon form  Write the augmented matrix, and make a zero in the bottom left.   The augmented matrix is This starts off like the last example. To cancel out the in row 2, we multiply the above it by and add. So we do :      Step 2: Keep going  Now make the matrix as simple as possible, so that when we convert it back to a linear system, we know the solution. Make a zero above the diagonal, and make the diagonal entries .   We pick up from the matrix we had in Step 1: The only variable left in row 2 is , since the is multiplied by . If we divide through by the , we get a simpler equation. So we scale row 2 with : Next, get rid of the in row 1 with . Notice that the stays the same, because there is a below it in row 2: Last, we want the to be a positive , so we change the sign of row 1 with : This is in something called reduced echelon form, which we will also define on the next page.     Step 3: Read off the solution  Turn the rows back into equations.   The rows say and , so Notice how simple it was to solve the system once we had reduced echelon form!       Summary of Main Ideas    If we stop at echelon form, we can solve the bottom row and then substitute back up.  If we keep going to reduced echelon form, we can just read off the solution.       "
},
{
  "id": "video-subsec-exploring",
  "level": "2",
  "url": "subsec-exploring.html#video-subsec-exploring",
  "type": "Figure",
  "number": "1.1.20",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-explore-echelon",
  "level": "2",
  "url": "subsec-exploring.html#ex-explore-echelon",
  "type": "Example",
  "number": "1.1.21",
  "title": "Stopping at Echelon Form.",
  "body": " Stopping at Echelon Form   Use the three elementary row operations to solve the linear system.     Step 1: Make a zero in the bottom left  Write the augmented matrix, and use a row operation to turn the into a .   The augmented matrix is We want to get rid of the . To cancel it out, we can multiply the above it by and add. So we do : This matrix is in something called echelon form. Don't worry about what that means yet. We will define it on the next page.     Step 2: Solve from the bottom up  What happens if we stop at echelon form? Turn the rows back into equations and solve.   Converting back to a linear system, the rows say and .  We can solve the bottom row first: , so .  Then we can solve the other row by subbing in : The solution is , .    "
},
{
  "id": "ex-explore-reduced",
  "level": "2",
  "url": "subsec-exploring.html#ex-explore-reduced",
  "type": "Example",
  "number": "1.1.22",
  "title": "Going All the Way to Reduced Echelon Form.",
  "body": " Going All the Way to Reduced Echelon Form   Solve the linear system using row operations.     Step 1: Get to echelon form  Write the augmented matrix, and make a zero in the bottom left.   The augmented matrix is This starts off like the last example. To cancel out the in row 2, we multiply the above it by and add. So we do :      Step 2: Keep going  Now make the matrix as simple as possible, so that when we convert it back to a linear system, we know the solution. Make a zero above the diagonal, and make the diagonal entries .   We pick up from the matrix we had in Step 1: The only variable left in row 2 is , since the is multiplied by . If we divide through by the , we get a simpler equation. So we scale row 2 with : Next, get rid of the in row 1 with . Notice that the stays the same, because there is a below it in row 2: Last, we want the to be a positive , so we change the sign of row 1 with : This is in something called reduced echelon form, which we will also define on the next page.     Step 3: Read off the solution  Turn the rows back into equations.   The rows say and , so Notice how simple it was to solve the system once we had reduced echelon form!    "
},
{
  "id": "subsec-echelon-forms",
  "level": "1",
  "url": "subsec-echelon-forms.html",
  "type": "Subsection",
  "number": "1.1.5",
  "title": "Echelon Form and Reduced Echelon Form",
  "body": " Echelon Form and Reduced Echelon Form  We learn what (row) echelon form and reduced (row) echelon form are. We often leave out the row in this course. It's very easy to solve systems once they are in reduced echelon form. We will see later on that just echelon form also reveals a lot of information about a system of equations.    Watch this first. The notes from the video are typed up below.      Leading Entry   The leading entry of a row in a matrix is the first nonzero entry in the row.    To find the leading entry of a row, go from left to right and skip over any zeros. For example, the leading entries are boxed here. There is no leading entry in the 3rd row, since it is all zeros.    Echelon Form   A matrix is in echelon form if it satisfies the following two properties:  All nonzero rows are above any rows of all zeros.  Each leading entry of a row is in a column to the right of the leading entry in the row above it.      Here is what each property looks like. The boxed leading entries are nonzero, and a can be any number.  The row of all zeros has to be at the very bottom:   As we go down the rows, the leading entries move to the right:      Echelon Form   Is each matrix in echelon form? Find the leading entries first.     Yes. The leading entries are and , and the is to the right of the .     Yes. The leading entries , , and move to the right as we go down.     Yes. The leading entries are and , and the row of 's is at the bottom.     No. Property 2 fails in the 3rd row: its leading entry is in column 1, but the leading entry above it is in column 2. The leading entry went to the left instead of to the right.     Reduced Echelon Form   If a matrix in echelon form satisfies the following additional conditions, then it is in reduced echelon form :  The leading entry in each nonzero row is a .  Each leading is the only nonzero entry in its column.      The entries below a leading entry are already in echelon form. In reduced echelon form, the entries above it have to be , too:   So to check if a matrix is in reduced echelon form, ask:  Is it in echelon form?  Is every leading entry a ?  Are all of the other entries in those columns ?  These are both in reduced echelon form. Each leading is boxed, and everything else in its column is :    Not in Reduced Echelon Form   Why are these not in reduced echelon form? Try to figure it out before you look.     The needs to be , since it is in the same column as the leading in row 2.     The leading entry needs to be a . (This one isn't in echelon form either, since the leading entries and are in the same column.)     Is Echelon Form Unique?  A matrix can have many different echelon forms, but it has only one reduced echelon form. For example, in we found an echelon form. If we divide row 2 by , we get another matrix that is also in echelon form: But no matter which row operations we use, we always end up at the same reduced echelon form: So if you and a classmate get different echelon forms, you could both be right. If you get different reduced echelon forms, someone made a mistake!!     Summary of Main Ideas    Echelon form: rows of all zeros are at the bottom, and the leading entries move to the right as we go down.  Reduced echelon form: also, every leading entry is a , and it is the only nonzero entry in its column. So there are zeros below and above it.  Every matrix has just one reduced echelon form.       "
},
{
  "id": "video-subsec-echelon-forms",
  "level": "2",
  "url": "subsec-echelon-forms.html#video-subsec-echelon-forms",
  "type": "Figure",
  "number": "1.1.23",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-leading-entry",
  "level": "2",
  "url": "subsec-echelon-forms.html#def-leading-entry",
  "type": "Definition",
  "number": "1.1.24",
  "title": "Leading Entry.",
  "body": " Leading Entry   The leading entry of a row in a matrix is the first nonzero entry in the row.   "
},
{
  "id": "def-echelon-form",
  "level": "2",
  "url": "subsec-echelon-forms.html#def-echelon-form",
  "type": "Definition",
  "number": "1.1.25",
  "title": "Echelon Form.",
  "body": " Echelon Form   A matrix is in echelon form if it satisfies the following two properties:  All nonzero rows are above any rows of all zeros.  Each leading entry of a row is in a column to the right of the leading entry in the row above it.     "
},
{
  "id": "ex-echelon-form",
  "level": "2",
  "url": "subsec-echelon-forms.html#ex-echelon-form",
  "type": "Example",
  "number": "1.1.26",
  "title": "Echelon Form.",
  "body": " Echelon Form   Is each matrix in echelon form? Find the leading entries first.     Yes. The leading entries are and , and the is to the right of the .     Yes. The leading entries , , and move to the right as we go down.     Yes. The leading entries are and , and the row of 's is at the bottom.     No. Property 2 fails in the 3rd row: its leading entry is in column 1, but the leading entry above it is in column 2. The leading entry went to the left instead of to the right.   "
},
{
  "id": "def-reduced-echelon-form",
  "level": "2",
  "url": "subsec-echelon-forms.html#def-reduced-echelon-form",
  "type": "Definition",
  "number": "1.1.27",
  "title": "Reduced Echelon Form.",
  "body": " Reduced Echelon Form   If a matrix in echelon form satisfies the following additional conditions, then it is in reduced echelon form :  The leading entry in each nonzero row is a .  Each leading is the only nonzero entry in its column.     "
},
{
  "id": "ex-not-reduced",
  "level": "2",
  "url": "subsec-echelon-forms.html#ex-not-reduced",
  "type": "Example",
  "number": "1.1.28",
  "title": "Not in Reduced Echelon Form.",
  "body": " Not in Reduced Echelon Form   Why are these not in reduced echelon form? Try to figure it out before you look.     The needs to be , since it is in the same column as the leading in row 2.     The leading entry needs to be a . (This one isn't in echelon form either, since the leading entries and are in the same column.)   "
},
{
  "id": "rem-uniqueness",
  "level": "2",
  "url": "subsec-echelon-forms.html#rem-uniqueness",
  "type": "Remark",
  "number": "1.1.29",
  "title": "Is Echelon Form Unique?",
  "body": " Is Echelon Form Unique?  A matrix can have many different echelon forms, but it has only one reduced echelon form. For example, in we found an echelon form. If we divide row 2 by , we get another matrix that is also in echelon form: But no matter which row operations we use, we always end up at the same reduced echelon form: So if you and a classmate get different echelon forms, you could both be right. If you get different reduced echelon forms, someone made a mistake!!  "
},
{
  "id": "practice-1-1",
  "level": "1",
  "url": "practice-1-1.html",
  "type": "Exercises",
  "number": "1.1.6",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Echelon Form, Reduced Echelon Form, or Neither   Determine whether the following is in (just) echelon form, reduced echelon form, or neither.     Neither. The leading entries and are in the same column. The in row 3 should be for echelon form.     Reduced echelon form. Each leading entry is a , and it is the only nonzero entry in its column.     Neither. The in row 3 needs to be .     Echelon form. The and the would need to be for reduced echelon form.     Neither. The row of all 's should be at the bottom.        "
},
{
  "id": "prac-1-echelon",
  "level": "2",
  "url": "practice-1-1.html#prac-1-echelon",
  "type": "Exercise",
  "number": "1.1.6.1",
  "title": "Echelon Form, Reduced Echelon Form, or Neither.",
  "body": " Echelon Form, Reduced Echelon Form, or Neither   Determine whether the following is in (just) echelon form, reduced echelon form, or neither.     Neither. The leading entries and are in the same column. The in row 3 should be for echelon form.     Reduced echelon form. Each leading entry is a , and it is the only nonzero entry in its column.     Neither. The in row 3 needs to be .     Echelon form. The and the would need to be for reduced echelon form.     Neither. The row of all 's should be at the bottom.   "
},
{
  "id": "homework-1-1",
  "level": "1",
  "url": "homework-1-1.html",
  "type": "Exercises",
  "number": "1.1.7",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    A matrix has three columns.  False    If two students correctly row reduce the same matrix to echelon form, they must get the same matrix.  False    If two students correctly row reduce the same matrix to reduced echelon form, they must get the same matrix.  True    A linear system can have exactly two solutions.  False     Row Operations and Undoing Them   Find the elementary row operation that transforms the first matrix into the second. Then find the row operation that transforms the second matrix back into the first.     , undone by     , undone by     , undone by        "
},
{
  "id": "hw-1-true-false",
  "level": "2",
  "url": "homework-1-1.html#hw-1-true-false",
  "type": "Exercise",
  "number": "1.1.7.1",
  "title": "True or False.",
  "body": " True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    A matrix has three columns.  False    If two students correctly row reduce the same matrix to echelon form, they must get the same matrix.  False    If two students correctly row reduce the same matrix to reduced echelon form, they must get the same matrix.  True    A linear system can have exactly two solutions.  False   "
},
{
  "id": "hw-1-row-ops",
  "level": "2",
  "url": "homework-1-1.html#hw-1-row-ops",
  "type": "Exercise",
  "number": "1.1.7.2",
  "title": "Row Operations and Undoing Them.",
  "body": " Row Operations and Undoing Them   Find the elementary row operation that transforms the first matrix into the second. Then find the row operation that transforms the second matrix back into the first.     , undone by     , undone by     , undone by   "
},
{
  "id": "subsec-pivots",
  "level": "1",
  "url": "subsec-pivots.html",
  "type": "Subsection",
  "number": "1.2.1",
  "title": "Pivots",
  "body": " Pivots  A pivot ends up being useful terminology in this course, and we will use it in Gauss-Jordan elimination.    Watch this first. The notes from the video are typed up below.      Pivots   A pivot position in a matrix is a location in that corresponds to a leading in the reduced echelon form of , or a leading entry in an echelon form of .  A pivot column is a column that contains a pivot.  A pivot is a number in a pivot position. Pivots are always nonzero.      For example, this matrix is already in echelon form, so the pivots are the leading entries:   The pivot positions are and .  The pivot columns are column 1 and column 3.  The pivots are and .     Finding Pivots   Use elementary row operations to reduce each matrix into echelon form. Then identify all pivot columns and pivots. Try to figure out the row operation yourself before you look.      To get echelon form, we want the in row 2 to become zero. So we use row replacement on row 2, : The pivots are (in the position) and (in the position). The pivot columns are column 1 and column 3.       Row 2 already has a zero in the first column, which is good! We just need to get rid of the in row 3, using : We're not done yet. The leading entry in row 2 is a , and we need the entry below it to be zero, too. So we use : The pivots are (in the position) and (in the position). The pivot columns are column 1 and column 2.       This one has a zero in the first entry of the first row. The easiest way to get a nonzero number there is to swap the rows, : The pivots are (in the position) and (in the position). The pivot columns are column 1 and column 2.       Summary of Main Ideas    To find the pivots of a matrix, get it into echelon form and look at the leading entries.  Pivots are always nonzero.       "
},
{
  "id": "video-subsec-pivots",
  "level": "2",
  "url": "subsec-pivots.html#video-subsec-pivots",
  "type": "Figure",
  "number": "1.2.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-pivot",
  "level": "2",
  "url": "subsec-pivots.html#def-pivot",
  "type": "Definition",
  "number": "1.2.2",
  "title": "Pivots.",
  "body": " Pivots   A pivot position in a matrix is a location in that corresponds to a leading in the reduced echelon form of , or a leading entry in an echelon form of .  A pivot column is a column that contains a pivot.  A pivot is a number in a pivot position. Pivots are always nonzero.     "
},
{
  "id": "ex-find-pivots",
  "level": "2",
  "url": "subsec-pivots.html#ex-find-pivots",
  "type": "Example",
  "number": "1.2.3",
  "title": "Finding Pivots.",
  "body": " Finding Pivots   Use elementary row operations to reduce each matrix into echelon form. Then identify all pivot columns and pivots. Try to figure out the row operation yourself before you look.      To get echelon form, we want the in row 2 to become zero. So we use row replacement on row 2, : The pivots are (in the position) and (in the position). The pivot columns are column 1 and column 3.       Row 2 already has a zero in the first column, which is good! We just need to get rid of the in row 3, using : We're not done yet. The leading entry in row 2 is a , and we need the entry below it to be zero, too. So we use : The pivots are (in the position) and (in the position). The pivot columns are column 1 and column 2.       This one has a zero in the first entry of the first row. The easiest way to get a nonzero number there is to swap the rows, : The pivots are (in the position) and (in the position). The pivot columns are column 1 and column 2.    "
},
{
  "id": "subsec-gauss-jordan",
  "level": "1",
  "url": "subsec-gauss-jordan.html",
  "type": "Subsection",
  "number": "1.2.2",
  "title": "The Gauss-Jordan Algorithm",
  "body": " The Gauss-Jordan Algorithm  We finally learn how to get a matrix into reduced echelon form, so solving large systems of equations becomes much easier! The first time you see this, it might be a lot of steps to process, but once you understand the idea and get practice doing it, it will become more automatic. We will be doing this throughout the entire semester.    Watch this first. The notes from the video are typed up below.     Video correction: At 7:21, the row operation should be .    Gauss-Jordan Elimination    Gauss-Jordan elimination is a row reduction algorithm to reduce any matrix to reduced echelon form.  Steps 1-4 produce a matrix in echelon form ( working from left to right ).  Step 5 produces a matrix in reduced echelon form ( working from right to left ).      There is never only one way to row reduce a matrix, but this algorithm gives us a systematic way that always works!    Gauss-Jordan Elimination, Step by Step   Our goal is to get the following matrix into reduced echelon form using only the elementary row operations: Read through all five steps first, then open each solution to see the computation. Pivots and pivot positions are boxed.    Step 1: Find the pivot column   Begin with the leftmost nonzero column. This is a pivot column, and the pivot position is at the top.    Column 1 is a nonzero column, since it has at least one nonzero entry. It is the leftmost one, so the pivot position is the top entry of column 1:      Step 2: Move a nonzero entry into the pivot position   Select a nonzero entry in the pivot column as a pivot. If necessary, interchange rows to move this entry to the pivot position.    The pivot position has a in it, and we don't want that. We choose the in row 2 to be our pivot, so we swap rows 1 and 2, . Now the pivot is :      Step 3: Make zeros below the pivot   Use row replacement operations to create zeros in all positions below the pivot.    Row 2 already has a below the pivot. We need to make the in row 3 a zero, so we subtract row 1 from row 3, . It is important that we are using row 1 here, since that is the row with the pivot:      Step 4: Repeat on the rows that are left   Cover (or ignore) the row containing the pivot position and cover all rows above it. Apply steps 1-3 to the submatrix that remains. Repeat the process until there are no more nonzero rows to modify.    Ignore row 1. In the rows that are left, the leftmost nonzero column is column 2, so the next pivot position is in row 2, column 2:   We swap rows 2 and 3, , to make the pivot . (We didn't have to swap here, since is already nonzero. But it is a lot easier to do row replacement when the pivot is or .)   Now make the below the pivot a zero, using : This is in echelon form!  Notice that the in the first column of row 3 stayed a , because row 2 has a there, too. This is an important part of why the algorithm works. When we make our zeros in the right order, they stay zero.     Step 5: Work back from right to left   Beginning with the rightmost pivot and working upward and to the left, create zeros above each pivot. If a pivot is not , make it a using a scaling operation.    The rightmost pivot is the in column 5. We need to make the and the above it zero. These two operations don't affect each other, so we can do them at the same time, using and :   Everything to the left of the pivot in row 3 is zero, so nothing else in rows 1 and 2 changed. This is why we work from right to left!  The next pivot is the in column 2. In reduced echelon form, leading entries have to be . Scale row 2 by to make the pivot a (written ): Then make a zero above it, using :   The last pivot is the in column 1. Scale row 1 to make it a (written ): This is in reduced echelon form!!       Summary of Main Ideas    Work from left to right , making 's below each pivot. This gets the matrix into echelon form.  Then work from right to left , making 's above each pivot and making each pivot a . This gets the matrix into reduced echelon form.  Always use the row with the pivot to make the zeros. If you go in this order, the zeros you already made will stay zero.     "
},
{
  "id": "video-gauss-jordan",
  "level": "2",
  "url": "subsec-gauss-jordan.html#video-gauss-jordan",
  "type": "Figure",
  "number": "1.2.4",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-gauss-jordan",
  "level": "2",
  "url": "subsec-gauss-jordan.html#def-gauss-jordan",
  "type": "Definition",
  "number": "1.2.5",
  "title": "Gauss-Jordan Elimination.",
  "body": " Gauss-Jordan Elimination    Gauss-Jordan elimination is a row reduction algorithm to reduce any matrix to reduced echelon form.  Steps 1-4 produce a matrix in echelon form ( working from left to right ).  Step 5 produces a matrix in reduced echelon form ( working from right to left ).     "
},
{
  "id": "ex-gauss-jordan",
  "level": "2",
  "url": "subsec-gauss-jordan.html#ex-gauss-jordan",
  "type": "Example",
  "number": "1.2.6",
  "title": "Gauss-Jordan Elimination, Step by Step.",
  "body": " Gauss-Jordan Elimination, Step by Step   Our goal is to get the following matrix into reduced echelon form using only the elementary row operations: Read through all five steps first, then open each solution to see the computation. Pivots and pivot positions are boxed.    Step 1: Find the pivot column   Begin with the leftmost nonzero column. This is a pivot column, and the pivot position is at the top.    Column 1 is a nonzero column, since it has at least one nonzero entry. It is the leftmost one, so the pivot position is the top entry of column 1:      Step 2: Move a nonzero entry into the pivot position   Select a nonzero entry in the pivot column as a pivot. If necessary, interchange rows to move this entry to the pivot position.    The pivot position has a in it, and we don't want that. We choose the in row 2 to be our pivot, so we swap rows 1 and 2, . Now the pivot is :      Step 3: Make zeros below the pivot   Use row replacement operations to create zeros in all positions below the pivot.    Row 2 already has a below the pivot. We need to make the in row 3 a zero, so we subtract row 1 from row 3, . It is important that we are using row 1 here, since that is the row with the pivot:      Step 4: Repeat on the rows that are left   Cover (or ignore) the row containing the pivot position and cover all rows above it. Apply steps 1-3 to the submatrix that remains. Repeat the process until there are no more nonzero rows to modify.    Ignore row 1. In the rows that are left, the leftmost nonzero column is column 2, so the next pivot position is in row 2, column 2:   We swap rows 2 and 3, , to make the pivot . (We didn't have to swap here, since is already nonzero. But it is a lot easier to do row replacement when the pivot is or .)   Now make the below the pivot a zero, using : This is in echelon form!  Notice that the in the first column of row 3 stayed a , because row 2 has a there, too. This is an important part of why the algorithm works. When we make our zeros in the right order, they stay zero.     Step 5: Work back from right to left   Beginning with the rightmost pivot and working upward and to the left, create zeros above each pivot. If a pivot is not , make it a using a scaling operation.    The rightmost pivot is the in column 5. We need to make the and the above it zero. These two operations don't affect each other, so we can do them at the same time, using and :   Everything to the left of the pivot in row 3 is zero, so nothing else in rows 1 and 2 changed. This is why we work from right to left!  The next pivot is the in column 2. In reduced echelon form, leading entries have to be . Scale row 2 by to make the pivot a (written ): Then make a zero above it, using :   The last pivot is the in column 1. Scale row 1 to make it a (written ): This is in reduced echelon form!!    "
},
{
  "id": "subsec-interpolating",
  "level": "1",
  "url": "subsec-interpolating.html",
  "type": "Subsection",
  "number": "1.2.3",
  "title": "Interpolating Polynomials and More Gauss-Jordan",
  "body": " Interpolating Polynomials and More Gauss-Jordan  The first example is just more on Gauss-Jordan elimination. The other example is finding an interpolating polynomial, which is a polynomial that goes through a given set of points. It turns out that trying to find it reduces to solving a linear system for the coefficients of the polynomial!    Watch this first. The notes from the video are typed up below.      Solving a System with Gauss-Jordan Elimination   Find the reduced echelon form of the augmented matrix corresponding to this linear system using Gauss-Jordan elimination.     Step 1: Work from left to right to get echelon form  Write the augmented matrix, and make zeros below each pivot.   The augmented matrix is Make zeros below the first pivot, using and : Make a zero below the second pivot, using : Notice that the in the first column of row 3 stayed the same, since there is a above it in row 2. This always happens when we follow the algorithm. The matrix is now in echelon form.     Step 2: Work from right to left to get reduced echelon form  Make each pivot a , and make zeros above each pivot.   We pick up from the echelon form: Scale to make the pivots , using and . (In the algorithm, we scaled row 1 later. You can choose whatever is most convenient for you.) Make zeros above the third pivot, using and : Columns 1 and 2 didn't change, because row 3 has zeros there. Make a zero above the second pivot, using : This is in reduced echelon form.     Step 3: Read off the solution  Turn the rows back into equations.      Interpolating Polynomial   Suppose experimental data is represented by a set of points in the plane. An interpolating polynomial for the data is a polynomial whose graph passes through every point.     Finding an Interpolating Polynomial   Find the interpolating polynomial for the data , , and .   A downward-opening parabola passing through the points (1, 12), (2, 15), and (3, 16).     Step 1: Turn each point into an equation  Plug each point into . The unknowns are , , and !     gives , so .  gives , so .  gives , so .       Step 2: Solve the system for the coefficients  Write the augmented matrix, and use Gauss-Jordan elimination. Try this on your own first, and then check your work.   Our variables are , , and , so the columns go with those: Using and : Using : This is in echelon form. Now we work from right to left. To cancel out the entries above the rightmost pivot, we use and : Dividing row 2 by , written : Using :      Step 3: Write the polynomial  Read off , , and , and plug them into .   We have , , and . But we're not quite done!! The question was not just to solve for , , and . It was to find the polynomial, which is        Summary of Main Ideas    Gauss-Jordan elimination on the augmented matrix solves the whole system.  To find an interpolating polynomial, each point gives one linear equation. The unknowns are the coefficients of the polynomial. Once you find them, don't forget to write the polynomial!       "
},
{
  "id": "video-subsec-interpolating",
  "level": "2",
  "url": "subsec-interpolating.html#video-subsec-interpolating",
  "type": "Figure",
  "number": "1.2.7",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-gj-system",
  "level": "2",
  "url": "subsec-interpolating.html#ex-gj-system",
  "type": "Example",
  "number": "1.2.8",
  "title": "Solving a System with Gauss-Jordan Elimination.",
  "body": " Solving a System with Gauss-Jordan Elimination   Find the reduced echelon form of the augmented matrix corresponding to this linear system using Gauss-Jordan elimination.     Step 1: Work from left to right to get echelon form  Write the augmented matrix, and make zeros below each pivot.   The augmented matrix is Make zeros below the first pivot, using and : Make a zero below the second pivot, using : Notice that the in the first column of row 3 stayed the same, since there is a above it in row 2. This always happens when we follow the algorithm. The matrix is now in echelon form.     Step 2: Work from right to left to get reduced echelon form  Make each pivot a , and make zeros above each pivot.   We pick up from the echelon form: Scale to make the pivots , using and . (In the algorithm, we scaled row 1 later. You can choose whatever is most convenient for you.) Make zeros above the third pivot, using and : Columns 1 and 2 didn't change, because row 3 has zeros there. Make a zero above the second pivot, using : This is in reduced echelon form.     Step 3: Read off the solution  Turn the rows back into equations.    "
},
{
  "id": "def-interpolating",
  "level": "2",
  "url": "subsec-interpolating.html#def-interpolating",
  "type": "Definition",
  "number": "1.2.9",
  "title": "Interpolating Polynomial.",
  "body": " Interpolating Polynomial   Suppose experimental data is represented by a set of points in the plane. An interpolating polynomial for the data is a polynomial whose graph passes through every point.   "
},
{
  "id": "ex-interpolating",
  "level": "2",
  "url": "subsec-interpolating.html#ex-interpolating",
  "type": "Example",
  "number": "1.2.10",
  "title": "Finding an Interpolating Polynomial.",
  "body": " Finding an Interpolating Polynomial   Find the interpolating polynomial for the data , , and .   A downward-opening parabola passing through the points (1, 12), (2, 15), and (3, 16).     Step 1: Turn each point into an equation  Plug each point into . The unknowns are , , and !     gives , so .  gives , so .  gives , so .       Step 2: Solve the system for the coefficients  Write the augmented matrix, and use Gauss-Jordan elimination. Try this on your own first, and then check your work.   Our variables are , , and , so the columns go with those: Using and : Using : This is in echelon form. Now we work from right to left. To cancel out the entries above the rightmost pivot, we use and : Dividing row 2 by , written : Using :      Step 3: Write the polynomial  Read off , , and , and plug them into .   We have , , and . But we're not quite done!! The question was not just to solve for , , and . It was to find the polynomial, which is     "
},
{
  "id": "practice-1-2",
  "level": "1",
  "url": "practice-1-2.html",
  "type": "Exercises",
  "number": "1.2.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Gauss-Jordan Elimination   Find the reduced echelon form of the augmented matrix corresponding to this linear system using Gauss-Jordan elimination. Then state the solution set.     The augmented matrix is There is already a in the first column, so we move it to the top, using : Make zeros below the pivot, using and : Dividing row 2 by , written : Using : This is in echelon form. Now make a zero above the second pivot, using : This is in reduced echelon form.  The system is consistent, and there is no pivot in the third column, so is a free variable. The rows say  , so .  , so .  , which gives no info.  In tuple form, the solution set is where is any real number.     Interpolating Polynomial   Find the interpolating polynomial for the data , , and .    Plug in each point to get an equation:  gives .  gives .  gives .  The augmented matrix is Using and : Using : Now work from right to left. Using and : Using : Using : So , , , and the interpolating polynomial is You can check your answer by plugging in the points. For example, when we get .        "
},
{
  "id": "prac-1-gauss-jordan",
  "level": "2",
  "url": "practice-1-2.html#prac-1-gauss-jordan",
  "type": "Exercise",
  "number": "1.2.4.1",
  "title": "Gauss-Jordan Elimination.",
  "body": " Gauss-Jordan Elimination   Find the reduced echelon form of the augmented matrix corresponding to this linear system using Gauss-Jordan elimination. Then state the solution set.     The augmented matrix is There is already a in the first column, so we move it to the top, using : Make zeros below the pivot, using and : Dividing row 2 by , written : Using : This is in echelon form. Now make a zero above the second pivot, using : This is in reduced echelon form.  The system is consistent, and there is no pivot in the third column, so is a free variable. The rows say  , so .  , so .  , which gives no info.  In tuple form, the solution set is where is any real number.   "
},
{
  "id": "prac-1-interpolating",
  "level": "2",
  "url": "practice-1-2.html#prac-1-interpolating",
  "type": "Exercise",
  "number": "1.2.4.2",
  "title": "Interpolating Polynomial.",
  "body": " Interpolating Polynomial   Find the interpolating polynomial for the data , , and .    Plug in each point to get an equation:  gives .  gives .  gives .  The augmented matrix is Using and : Using : Now work from right to left. Using and : Using : Using : So , , , and the interpolating polynomial is You can check your answer by plugging in the points. For example, when we get .   "
},
{
  "id": "homework-1-2",
  "level": "1",
  "url": "homework-1-2.html",
  "type": "Exercises",
  "number": "1.2.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Echelon Forms and Pivots   Determine whether each matrix is in reduced echelon form, echelon form only, or neither. If it is in echelon form (reduced or not), list the pivot columns.     Reduced echelon form, pivot columns 1 and 3     Echelon form only, pivot columns 1, 2, and 3     Neither     Reduced echelon form, pivot columns 1, 2, and 4     Solving Linear Systems   For each linear system:  Find the corresponding augmented matrix.  Perform Gauss-Jordan elimination (row reduction) on your augmented matrix. Indicate which elementary row operation was used at each step of elimination using appropriate notation such as , , or .  Give the solution set of the linear system or explain why no solution exists.               No solution (the system is inconsistent)       , where is any real number     Interpolating Polynomial   Suppose experimental data is represented by a set of points in the plane. An interpolating polynomial for the data is a polynomial whose graph passes through every point.    Set up a system of linear equations to find the interpolating polynomial that passes through all three of the following data points: , , and .  , , and    Find the augmented matrix corresponding to your linear system from part (a).     Solve your linear system using Gauss-Jordan elimination (row reduction) and find the interpolating polynomial.         "
},
{
  "id": "hw-1-echelon",
  "level": "2",
  "url": "homework-1-2.html#hw-1-echelon",
  "type": "Exercise",
  "number": "1.2.5.1",
  "title": "Echelon Forms and Pivots.",
  "body": " Echelon Forms and Pivots   Determine whether each matrix is in reduced echelon form, echelon form only, or neither. If it is in echelon form (reduced or not), list the pivot columns.     Reduced echelon form, pivot columns 1 and 3     Echelon form only, pivot columns 1, 2, and 3     Neither     Reduced echelon form, pivot columns 1, 2, and 4   "
},
{
  "id": "hw-1-systems",
  "level": "2",
  "url": "homework-1-2.html#hw-1-systems",
  "type": "Exercise",
  "number": "1.2.5.2",
  "title": "Solving Linear Systems.",
  "body": " Solving Linear Systems   For each linear system:  Find the corresponding augmented matrix.  Perform Gauss-Jordan elimination (row reduction) on your augmented matrix. Indicate which elementary row operation was used at each step of elimination using appropriate notation such as , , or .  Give the solution set of the linear system or explain why no solution exists.               No solution (the system is inconsistent)       , where is any real number   "
},
{
  "id": "hw-1-interpolating",
  "level": "2",
  "url": "homework-1-2.html#hw-1-interpolating",
  "type": "Exercise",
  "number": "1.2.5.3",
  "title": "Interpolating Polynomial.",
  "body": " Interpolating Polynomial   Suppose experimental data is represented by a set of points in the plane. An interpolating polynomial for the data is a polynomial whose graph passes through every point.    Set up a system of linear equations to find the interpolating polynomial that passes through all three of the following data points: , , and .  , , and    Find the augmented matrix corresponding to your linear system from part (a).     Solve your linear system using Gauss-Jordan elimination (row reduction) and find the interpolating polynomial.    "
},
{
  "id": "subsec-inconsistent",
  "level": "1",
  "url": "subsec-inconsistent.html",
  "type": "Subsection",
  "number": "1.3.1",
  "title": "Identifying Inconsistent Systems",
  "body": " Identifying Inconsistent Systems  A linear system has 3 possibilities: no solutions, a unique solution, or infinitely many solutions. Here we look at what each one means, and how to tell when there are no solutions.    Watch this first. The notes from the video are typed up below.      Number of Solutions   A linear system can have:  No solutions  A unique solution  Infinitely many solutions  If there are no solutions, a system is called inconsistent , and if there is at least one solution, the system is called consistent .    The real takeaway is that if there is a solution, there is either exactly one or infinitely many. You can't have just five solutions, for example.   The Three Possibilities with Two Lines   Each equation in and is a line, and a solution is a point that is on both lines.    A unique solution (consistent)    The lines are not parallel, so they cross at exactly one point.   Two lines that cross at one point, (3, 1).      Infinitely many solutions (consistent)    If you multiply the first equation by , you get the second equation, so these are the same line. Every point along the line is a solution.   Two equations that graph as the same line, one drawn on top of the other.      No solution (inconsistent)    This is almost the same as the last system, but the on the right side is now an . That shifts the second line, so the lines are parallel and never cross.   Two parallel lines that never cross.       Identifying an Inconsistent System   A linear system is inconsistent precisely when an echelon form of the augmented matrix has a row in the form where is nonzero .    A row like this says that is equal to some nonzero number, which is impossible. As soon as you see one, you know the system is inconsistent, even if you haven't gotten to echelon form yet, so you don't have to go any further!  It also works the other way. Echelon form is not unique (see ), but no matter which echelon form you get to, a row like this will always appear if the system is inconsistent.   An Inconsistent System   Is this system consistent?     The augmented matrix is Using : Row 2 says , or . This can never happen!! So there is no solution, and the system is inconsistent.      Summary of Main Ideas    A linear system has no solutions, a unique solution, or infinitely many solutions. Nothing else is possible.  A system is inconsistent when an echelon form of the augmented matrix has a row that is all zeros before the bar, with a nonzero number after it.       "
},
{
  "id": "video-subsec-inconsistent",
  "level": "2",
  "url": "subsec-inconsistent.html#video-subsec-inconsistent",
  "type": "Figure",
  "number": "1.3.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-consistent",
  "level": "2",
  "url": "subsec-inconsistent.html#def-consistent",
  "type": "Definition",
  "number": "1.3.2",
  "title": "Number of Solutions.",
  "body": " Number of Solutions   A linear system can have:  No solutions  A unique solution  Infinitely many solutions  If there are no solutions, a system is called inconsistent , and if there is at least one solution, the system is called consistent .   "
},
{
  "id": "ex-three-possibilities",
  "level": "2",
  "url": "subsec-inconsistent.html#ex-three-possibilities",
  "type": "Example",
  "number": "1.3.3",
  "title": "The Three Possibilities with Two Lines.",
  "body": " The Three Possibilities with Two Lines   Each equation in and is a line, and a solution is a point that is on both lines.    A unique solution (consistent)    The lines are not parallel, so they cross at exactly one point.   Two lines that cross at one point, (3, 1).      Infinitely many solutions (consistent)    If you multiply the first equation by , you get the second equation, so these are the same line. Every point along the line is a solution.   Two equations that graph as the same line, one drawn on top of the other.      No solution (inconsistent)    This is almost the same as the last system, but the on the right side is now an . That shifts the second line, so the lines are parallel and never cross.   Two parallel lines that never cross.     "
},
{
  "id": "fact-inconsistent",
  "level": "2",
  "url": "subsec-inconsistent.html#fact-inconsistent",
  "type": "Fact",
  "number": "1.3.4",
  "title": "Identifying an Inconsistent System.",
  "body": " Identifying an Inconsistent System   A linear system is inconsistent precisely when an echelon form of the augmented matrix has a row in the form where is nonzero .   "
},
{
  "id": "ex-inconsistent",
  "level": "2",
  "url": "subsec-inconsistent.html#ex-inconsistent",
  "type": "Example",
  "number": "1.3.5",
  "title": "An Inconsistent System.",
  "body": " An Inconsistent System   Is this system consistent?     The augmented matrix is Using : Row 2 says , or . This can never happen!! So there is no solution, and the system is inconsistent.   "
},
{
  "id": "subsec-infinitely-many",
  "level": "1",
  "url": "subsec-infinitely-many.html",
  "type": "Subsection",
  "number": "1.3.2",
  "title": "Systems with Infinitely Many Solutions",
  "body": " Systems with Infinitely Many Solutions  We introduce free variables and basic variables here. The presence of a free variable in a consistent system indicates infinitely many solutions. We also show how to express the general solution in terms of free variables.    Watch this first. The notes from the video are typed up below.      Finding a General Solution   Find the solution set of a linear system where the reduced augmented matrix is: The columns go with , and the pivots are boxed.    Step 1: Solve for the variables in pivot positions  Turn each row into an equation, and solve for the variable that goes with the pivot.   Each pivot goes with a variable. The pivots are in the columns for , , and , so we solve for those in terms of the other variables:    Row 1: , so .  Row 2: , so .  Row 3: , so .  Here and can be any real numbers. Once you choose and , that determines , , and , and you have a solution. So there are infinitely many solutions!     Step 2: Write the general solution  Write the solution set in tuple form, .   The general solution is where and are any real numbers.  The third coordinate is just , and the fifth coordinate is just . This might seem a little odd, but we didn't solve for those variables. We get to choose them!!     Step 3: Find some specific solutions   The general solution describes every solution at once. To get a specific solution, choose numbers for and . Find the solution with and , and the solution with and .    With and : With and : We could do this for any pair of and .      Basic and Free Variables   Once an augmented matrix has been converted to an echelon form, the variables corresponding to the pivot columns are called basic variables . All other variables are called free variables .     Identifying When There are Infinitely Many Solutions   If a linear system is consistent, then the presence of a free variable indicates it has infinitely many solutions.  Note: Make sure the matrix is in echelon form before you look for free variables.    In , the pivots are in columns 1, 2, and 4. So are basic variables, and are free variables.  If you want a cleaner way of writing the general solution, you can replace the free variables with other letters. If we let and , the general solution is for any real numbers . This doesn't say anything different. The second way looks a little neater, and the original way tells you which variables are free. Use whichever works for you!    Summary of Main Ideas    Columns with a pivot go with basic variables. All other variables are free.  A consistent system with a free variable has infinitely many solutions.  To write the general solution, solve for the basic variables in terms of the free variables.       "
},
{
  "id": "video-subsec-infinitely-many",
  "level": "2",
  "url": "subsec-infinitely-many.html#video-subsec-infinitely-many",
  "type": "Figure",
  "number": "1.3.6",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-infinitely-many",
  "level": "2",
  "url": "subsec-infinitely-many.html#ex-infinitely-many",
  "type": "Example",
  "number": "1.3.7",
  "title": "Finding a General Solution.",
  "body": " Finding a General Solution   Find the solution set of a linear system where the reduced augmented matrix is: The columns go with , and the pivots are boxed.    Step 1: Solve for the variables in pivot positions  Turn each row into an equation, and solve for the variable that goes with the pivot.   Each pivot goes with a variable. The pivots are in the columns for , , and , so we solve for those in terms of the other variables:    Row 1: , so .  Row 2: , so .  Row 3: , so .  Here and can be any real numbers. Once you choose and , that determines , , and , and you have a solution. So there are infinitely many solutions!     Step 2: Write the general solution  Write the solution set in tuple form, .   The general solution is where and are any real numbers.  The third coordinate is just , and the fifth coordinate is just . This might seem a little odd, but we didn't solve for those variables. We get to choose them!!     Step 3: Find some specific solutions   The general solution describes every solution at once. To get a specific solution, choose numbers for and . Find the solution with and , and the solution with and .    With and : With and : We could do this for any pair of and .    "
},
{
  "id": "def-basic-free",
  "level": "2",
  "url": "subsec-infinitely-many.html#def-basic-free",
  "type": "Definition",
  "number": "1.3.8",
  "title": "Basic and Free Variables.",
  "body": " Basic and Free Variables   Once an augmented matrix has been converted to an echelon form, the variables corresponding to the pivot columns are called basic variables . All other variables are called free variables .   "
},
{
  "id": "fact-infinitely-many",
  "level": "2",
  "url": "subsec-infinitely-many.html#fact-infinitely-many",
  "type": "Fact",
  "number": "1.3.9",
  "title": "Identifying When There are Infinitely Many Solutions.",
  "body": " Identifying When There are Infinitely Many Solutions   If a linear system is consistent, then the presence of a free variable indicates it has infinitely many solutions.  Note: Make sure the matrix is in echelon form before you look for free variables.   "
},
{
  "id": "subsec-unique-summary",
  "level": "1",
  "url": "subsec-unique-summary.html",
  "type": "Subsection",
  "number": "1.3.3",
  "title": "Unique Solutions and Summary of Solution Sets",
  "body": " Unique Solutions and Summary of Solution Sets  In a consistent system, a pivot in every column of the coefficient matrix means we have a unique solution! Also, make sure to keep note of the end of the video, which summarizes how to identify the number of solutions in a system.    Watch this first. The notes from the video are typed up below.      Unique Solutions   A consistent linear system has a unique solution when there is a pivot in every column of the coefficient matrix.  Note: You can determine this once the matrix is in echelon form.    Why does this work? If there is a pivot in every column, then every variable is a basic variable. That means there are no free variables, and a free variable is what we needed to have infinitely many solutions. If a system is consistent and doesn't have infinitely many solutions, then it has a unique solution.   A Unique Solution   How many solutions does the system with this augmented matrix have?     The columns before the bar go with , , and , and each one has a pivot. So there are no free variables, and there is a unique solution!       Summary of Main Ideas  Suppose you have a linear system where you put the augmented matrix into echelon form. The system has:   No solutions (it is inconsistent ) when there is a row in the form where is nonzero.  Otherwise, the system is consistent and has:   Infinitely many solutions when there is at least one free variable (there is a pivot-free column in the coefficient matrix).   A unique solution when there are no free variables (there is a pivot in every column of the coefficient matrix).    Echelon form is enough to tell how many solutions there are. But to actually solve the system, you should get the matrix all the way into reduced echelon form.     "
},
{
  "id": "video-subsec-unique-summary",
  "level": "2",
  "url": "subsec-unique-summary.html#video-subsec-unique-summary",
  "type": "Figure",
  "number": "1.3.10",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "fact-unique",
  "level": "2",
  "url": "subsec-unique-summary.html#fact-unique",
  "type": "Fact",
  "number": "1.3.11",
  "title": "Unique Solutions.",
  "body": " Unique Solutions   A consistent linear system has a unique solution when there is a pivot in every column of the coefficient matrix.  Note: You can determine this once the matrix is in echelon form.   "
},
{
  "id": "ex-unique",
  "level": "2",
  "url": "subsec-unique-summary.html#ex-unique",
  "type": "Example",
  "number": "1.3.12",
  "title": "A Unique Solution.",
  "body": " A Unique Solution   How many solutions does the system with this augmented matrix have?     The columns before the bar go with , , and , and each one has a pivot. So there are no free variables, and there is a unique solution!    "
},
{
  "id": "practice-1-3",
  "level": "1",
  "url": "practice-1-3.html",
  "type": "Exercises",
  "number": "1.3.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Finding a Solution Set   Find the solution set to the system whose augmented matrix has reduced echelon form:     The last row says , so the system is consistent. The pivots are in columns 1, 3, and 5, so are basic and are free. (It's fine that column 6 is all zeros. It just means that is free.)  Solve for the basic variables:  , so .  , so .  .  The solution set is where are any real numbers.     When is the System Consistent?   Determine the values of for which the system with the given augmented matrix is consistent.      Get the matrix into echelon form, using : The second row is all zeros before the bar, so the system is consistent only when the number after the bar is also zero:        Get the matrix into echelon form, using : The number after the bar in row 2 is , so we never get a row that is all zeros before the bar with a nonzero number after it. The system is always consistent , for every value of .  We can say even more:  When , so , there is no pivot in column 2, and there are infinitely many solutions.  When , there is a pivot in every column of the coefficient matrix, and the solution is unique.        A Mixture Problem   A chemist has one solution that is 25% saline and another solution that is 15% saline. How many mL of each solution should they use to end up with 50 mL of a solution that is 20% saline?    Choose your variables.  Let be the amount (in mL) of 25% saline solution, and let be the amount (in mL) of 15% saline solution.    Look for relationships between the variables to create a system of equations.     We end up with 50 mL, so .  It is 20% saline, so the amount of saline is .       Solve your system of equations.   The augmented matrix is Get rid of the decimals first, using : Using : Using : Using : So and . They should use 25 mL of each solution.      Traffic Flow   The network in the figure below shows the traffic flow (in vehicles per hour) over several one-way streets in downtown State College during a typical early afternoon.   Traffic network with four intersections, A, B, C, and D. The flows are listed below the figure.   The flows shown in the figure are:  Intersection A (bottom left): 300 and 500 come in. goes out to D, and goes out to B.  Intersection B (top left): comes in from A, and comes in from C. 300 and go out.  Intersection C (top right): 100 and 400 come in. goes out to B, and goes out to D.  Intersection D (bottom right): comes in from A, and comes in from C. 450 and 150 go out.      Write equations that describe the traffic flow. At each intersection, set the flow in equal to the flow out.     A: , so .  B: , so .  C: , so .  D: , so .       Find the general solution of the linear system. How many solutions are there?   The augmented matrix is Using : Using : Using , we get echelon form: Now work from right to left. Using and : Using : Using : Using , we get reduced echelon form:   There is no pivot in column 5, so is a free variable. The general solution is The linear system has infinitely many solutions. In real life, the number of vehicles can't be negative, so we would also need to be between and .         "
},
{
  "id": "prac-1-solution-set",
  "level": "2",
  "url": "practice-1-3.html#prac-1-solution-set",
  "type": "Exercise",
  "number": "1.3.4.1",
  "title": "Finding a Solution Set.",
  "body": " Finding a Solution Set   Find the solution set to the system whose augmented matrix has reduced echelon form:     The last row says , so the system is consistent. The pivots are in columns 1, 3, and 5, so are basic and are free. (It's fine that column 6 is all zeros. It just means that is free.)  Solve for the basic variables:  , so .  , so .  .  The solution set is where are any real numbers.   "
},
{
  "id": "prac-1-find-h",
  "level": "2",
  "url": "practice-1-3.html#prac-1-find-h",
  "type": "Exercise",
  "number": "1.3.4.2",
  "title": "When is the System Consistent?",
  "body": " When is the System Consistent?   Determine the values of for which the system with the given augmented matrix is consistent.      Get the matrix into echelon form, using : The second row is all zeros before the bar, so the system is consistent only when the number after the bar is also zero:        Get the matrix into echelon form, using : The number after the bar in row 2 is , so we never get a row that is all zeros before the bar with a nonzero number after it. The system is always consistent , for every value of .  We can say even more:  When , so , there is no pivot in column 2, and there are infinitely many solutions.  When , there is a pivot in every column of the coefficient matrix, and the solution is unique.      "
},
{
  "id": "prac-1-mixture",
  "level": "2",
  "url": "practice-1-3.html#prac-1-mixture",
  "type": "Exercise",
  "number": "1.3.4.3",
  "title": "A Mixture Problem.",
  "body": " A Mixture Problem   A chemist has one solution that is 25% saline and another solution that is 15% saline. How many mL of each solution should they use to end up with 50 mL of a solution that is 20% saline?    Choose your variables.  Let be the amount (in mL) of 25% saline solution, and let be the amount (in mL) of 15% saline solution.    Look for relationships between the variables to create a system of equations.     We end up with 50 mL, so .  It is 20% saline, so the amount of saline is .       Solve your system of equations.   The augmented matrix is Get rid of the decimals first, using : Using : Using : Using : So and . They should use 25 mL of each solution.    "
},
{
  "id": "prac-1-traffic",
  "level": "2",
  "url": "practice-1-3.html#prac-1-traffic",
  "type": "Exercise",
  "number": "1.3.4.4",
  "title": "Traffic Flow.",
  "body": " Traffic Flow   The network in the figure below shows the traffic flow (in vehicles per hour) over several one-way streets in downtown State College during a typical early afternoon.   Traffic network with four intersections, A, B, C, and D. The flows are listed below the figure.   The flows shown in the figure are:  Intersection A (bottom left): 300 and 500 come in. goes out to D, and goes out to B.  Intersection B (top left): comes in from A, and comes in from C. 300 and go out.  Intersection C (top right): 100 and 400 come in. goes out to B, and goes out to D.  Intersection D (bottom right): comes in from A, and comes in from C. 450 and 150 go out.      Write equations that describe the traffic flow. At each intersection, set the flow in equal to the flow out.     A: , so .  B: , so .  C: , so .  D: , so .       Find the general solution of the linear system. How many solutions are there?   The augmented matrix is Using : Using : Using , we get echelon form: Now work from right to left. Using and : Using : Using : Using , we get reduced echelon form:   There is no pivot in column 5, so is a free variable. The general solution is The linear system has infinitely many solutions. In real life, the number of vehicles can't be negative, so we would also need to be between and .    "
},
{
  "id": "homework-1-3",
  "level": "1",
  "url": "homework-1-3.html",
  "type": "Exercises",
  "number": "1.3.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    General Solutions   Find the general solution of the system with the given augmented matrix. State which variables are basic and which are free.     and , where are free. The basic variables are .     and , where is free. The basic variables are .     How Many Solutions?   Consider the linear system Determine all possible values of and so that the linear system has    no solution.  and    a unique solution.  (and can be any real number)    infinitely many solutions.  and     A Mixture Problem   A chemist has one solution that is 20% hydrochloric acid and another solution that is 70% hydrochloric acid. How many ounces of each solution should they use to produce 20 ounces of 50% hydrochloric acid solution?   8 ounces of the 20% solution and 12 ounces of the 70% solution    Traffic Flow   The network in the figure below shows the traffic flow (in vehicles per hour) over several one-way streets.   Traffic network with four intersections, A, B, C, and D. The flows are listed below the figure.   The flows shown in the figure are:  Coming into the network: 500 into A.  Going out of the network: 400 out of B, and 100 out of C.  Between intersections:  from A to B, from A to D, from A to C, from D to B, from D to C, and from C to B.      Write equations that describe the traffic flow. At each intersection, set the flow in equal to the flow out.     A:  B:  C:  D:       Find the augmented matrix corresponding to the system of linear equations in part (a).   With the equations in the order A, B, C, D (your rows may be in a different order):      [C] (You may use a calculator or computer algebra system to do the elimination process for this problem.) Give the reduced echelon form of your augmented matrix.     Find the general solution of the linear system.  , , and , where are free        "
},
{
  "id": "hw-1-general-solution",
  "level": "2",
  "url": "homework-1-3.html#hw-1-general-solution",
  "type": "Exercise",
  "number": "1.3.5.1",
  "title": "General Solutions.",
  "body": " General Solutions   Find the general solution of the system with the given augmented matrix. State which variables are basic and which are free.     and , where are free. The basic variables are .     and , where is free. The basic variables are .   "
},
{
  "id": "hw-1-h-and-k",
  "level": "2",
  "url": "homework-1-3.html#hw-1-h-and-k",
  "type": "Exercise",
  "number": "1.3.5.2",
  "title": "How Many Solutions?",
  "body": " How Many Solutions?   Consider the linear system Determine all possible values of and so that the linear system has    no solution.  and    a unique solution.  (and can be any real number)    infinitely many solutions.  and   "
},
{
  "id": "hw-1-mixture",
  "level": "2",
  "url": "homework-1-3.html#hw-1-mixture",
  "type": "Exercise",
  "number": "1.3.5.3",
  "title": "A Mixture Problem.",
  "body": " A Mixture Problem   A chemist has one solution that is 20% hydrochloric acid and another solution that is 70% hydrochloric acid. How many ounces of each solution should they use to produce 20 ounces of 50% hydrochloric acid solution?   8 ounces of the 20% solution and 12 ounces of the 70% solution  "
},
{
  "id": "hw-1-traffic",
  "level": "2",
  "url": "homework-1-3.html#hw-1-traffic",
  "type": "Exercise",
  "number": "1.3.5.4",
  "title": "Traffic Flow.",
  "body": " Traffic Flow   The network in the figure below shows the traffic flow (in vehicles per hour) over several one-way streets.   Traffic network with four intersections, A, B, C, and D. The flows are listed below the figure.   The flows shown in the figure are:  Coming into the network: 500 into A.  Going out of the network: 400 out of B, and 100 out of C.  Between intersections:  from A to B, from A to D, from A to C, from D to B, from D to C, and from C to B.      Write equations that describe the traffic flow. At each intersection, set the flow in equal to the flow out.     A:  B:  C:  D:       Find the augmented matrix corresponding to the system of linear equations in part (a).   With the equations in the order A, B, C, D (your rows may be in a different order):      [C] (You may use a calculator or computer algebra system to do the elimination process for this problem.) Give the reduced echelon form of your augmented matrix.     Find the general solution of the linear system.  , , and , where are free   "
},
{
  "id": "subsec-vectors",
  "level": "1",
  "url": "subsec-vectors.html",
  "type": "Subsection",
  "number": "2.1.1",
  "title": "Vectors and Vector Addition",
  "body": " Vectors and Vector Addition  A vector is an object that will continue to show up in this course. At a basic level, it is just a finite list of numbers. We have ways of visualizing vectors in the plane, and visualizing adding vectors in the plane!    Watch this first. The notes from the video are typed up below.     We will be looking at vectors in Euclidean space. For example, is the two-dimensional Euclidean space, which you've seen before. It's just the -plane!   Vectors in   If is a positive integer, a list of real numbers produces an -dimensional vector : The numbers are the components of . We say that is a vector in .    There is no one standard way to write a vector. In this class, we will mostly use these two:  The notation above is a column vector . You can think of it as an matrix.  is tuple notation . It is written the same way you would write a point.  We put an arrow above the letter, like , to show that it's a vector.   Visualizing a vector in  Let . The -component is , and the -component is . To draw it, plot the point . Then draw the segment connecting the origin to that point, with an arrow at the point:   An arrow in the plane from the origin to the point (1, 2).   The idea that a vector has a direction and a length is a big part of its geometry.    Visualizing a vector in  Let , with -component , -component , and -component . This is a little harder to draw, because it is a three-dimensional thing on something flat! Here is how we will always label the axes:  The -axis comes out towards you.  The -axis goes across, from left to right.  The -axis goes straight up.  First plot on the -plane. Then go up , and connect the origin to that last point:   An arrow in three dimensions from the origin to the point (1, 2, 3), which is 3 units above the point (1, 2) in the xy-plane.   Luckily, this is not a course in drawing!    Vector Addition   If and have the same number of components, we define their sum by adding component-wise:      Adding Two Vectors  Compute .         Parallelogram Law   Geometrically, lies along the diagonal of the parallelogram with sides and .     Adding Vectors in the Plane   Let and .    Step 1: Compute the sum  Find .     Step 2: See it on the graph  Draw , , and . What do you notice?    Vectors v = (1, 2) and w = (1, 1) drawn from the origin. A copy of w starts at the tip of v, and a copy of v starts at the tip of w. Together they make a parallelogram, and v + w = (2, 3) is its diagonal.   Start at the tip of . Go to the right by the -component of , and up by the -component of . This is the same as taking and placing it on top of , and we end up at the tip of !  We can also do it in the other order, and place on top of . We end up at the same place. The two paths make a parallelogram, and is the diagonal.       Summary of Main Ideas    A vector in is a list of numbers. We draw it as an arrow starting at the origin.  We add vectors component-wise. They need to have the same number of components.  To picture , place at the tip of . The sum is the diagonal of the parallelogram.       "
},
{
  "id": "video-subsec-vectors",
  "level": "2",
  "url": "subsec-vectors.html#video-subsec-vectors",
  "type": "Figure",
  "number": "2.1.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-vector",
  "level": "2",
  "url": "subsec-vectors.html#def-vector",
  "type": "Definition",
  "number": "2.1.2",
  "title": "Vectors in <span class=\"process-math\">\\(\\R^n\\)<\/span>.",
  "body": " Vectors in   If is a positive integer, a list of real numbers produces an -dimensional vector : The numbers are the components of . We say that is a vector in .   "
},
{
  "id": "subsec-vectors-6",
  "level": "2",
  "url": "subsec-vectors.html#subsec-vectors-6",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "column vector tuple notation "
},
{
  "id": "def-vector-addition",
  "level": "2",
  "url": "subsec-vectors.html#def-vector-addition",
  "type": "Definition",
  "number": "2.1.3",
  "title": "Vector Addition.",
  "body": " Vector Addition   If and have the same number of components, we define their sum by adding component-wise:    "
},
{
  "id": "ex-vector-addition",
  "level": "2",
  "url": "subsec-vectors.html#ex-vector-addition",
  "type": "Example",
  "number": "2.1.4",
  "title": "Adding Two Vectors.",
  "body": " Adding Two Vectors  Compute .       "
},
{
  "id": "fact-parallelogram",
  "level": "2",
  "url": "subsec-vectors.html#fact-parallelogram",
  "type": "Fact",
  "number": "2.1.5",
  "title": "Parallelogram Law.",
  "body": " Parallelogram Law   Geometrically, lies along the diagonal of the parallelogram with sides and .   "
},
{
  "id": "ex-parallelogram",
  "level": "2",
  "url": "subsec-vectors.html#ex-parallelogram",
  "type": "Example",
  "number": "2.1.6",
  "title": "Adding Vectors in the Plane.",
  "body": " Adding Vectors in the Plane   Let and .    Step 1: Compute the sum  Find .     Step 2: See it on the graph  Draw , , and . What do you notice?    Vectors v = (1, 2) and w = (1, 1) drawn from the origin. A copy of w starts at the tip of v, and a copy of v starts at the tip of w. Together they make a parallelogram, and v + w = (2, 3) is its diagonal.   Start at the tip of . Go to the right by the -component of , and up by the -component of . This is the same as taking and placing it on top of , and we end up at the tip of !  We can also do it in the other order, and place on top of . We end up at the same place. The two paths make a parallelogram, and is the diagonal.    "
},
{
  "id": "subsec-scalar-multiplication",
  "level": "1",
  "url": "subsec-scalar-multiplication.html",
  "type": "Subsection",
  "number": "2.1.2",
  "title": "Scalar Multiplication and Algebraic Properties",
  "body": " Scalar Multiplication and Algebraic Properties  We show how to multiply a vector by a scalar (a constant real number)! We also discuss a few algebraic properties of vector addition and scalar multiplication, which you will most likely just do automatically and not really memorize.    Watch this first. The notes from the video are typed up below.      Scalar Multiplication   Suppose is a scalar and is a vector. To find , multiply every component of by :     For example,    What Does Scalar Multiplication Look Like?   Scalar multiplication has some pretty nice geometric interpretations. Let's see this with what appears to be our favorite vector, !! Compute each multiple below, and describe what it looks like compared to .      This stretches by a factor of . It is three times as long, in the same direction, and it lies on the same line as .      This flips over the origin. It has the opposite direction, but it still has the same length.      This does both of the previous things! The scales by a factor of , and the negative sign changes the direction.    Here they all are on the same graph. Notice that every multiple of lies on the same line through the origin. This will be really important when we get to span!   The vectors v = (1, 2), 3v = (3, 6), negative v = (-1, -2), and -3v = (-3, -6), all lying on one line through the origin.   Next is a big list of properties. It might look intimidating, but basically this list is saying these are all things you would want to be true naturally, and they are true! The zero vector , , is the vector with a in every component.   Algebraic Properties of Vectors   For all , , and in and all scalars and :  (commutativity)  (associativity)   (all of the components cancel)  (distribute the scalar to both vectors)  (distribute the vector to both scalars)  (group the scalars together)         Summary of Main Ideas    To find , multiply every component of by .  Every multiple of lies on the same line as . The scalar changes the length, and a negative scalar flips the direction.       "
},
{
  "id": "video-subsec-scalar-multiplication",
  "level": "2",
  "url": "subsec-scalar-multiplication.html#video-subsec-scalar-multiplication",
  "type": "Figure",
  "number": "2.1.7",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-scalar-multiplication",
  "level": "2",
  "url": "subsec-scalar-multiplication.html#def-scalar-multiplication",
  "type": "Definition",
  "number": "2.1.8",
  "title": "Scalar Multiplication.",
  "body": " Scalar Multiplication   Suppose is a scalar and is a vector. To find , multiply every component of by :    "
},
{
  "id": "ex-scalar-geometry",
  "level": "2",
  "url": "subsec-scalar-multiplication.html#ex-scalar-geometry",
  "type": "Example",
  "number": "2.1.9",
  "title": "What Does Scalar Multiplication Look Like?",
  "body": " What Does Scalar Multiplication Look Like?   Scalar multiplication has some pretty nice geometric interpretations. Let's see this with what appears to be our favorite vector, !! Compute each multiple below, and describe what it looks like compared to .      This stretches by a factor of . It is three times as long, in the same direction, and it lies on the same line as .      This flips over the origin. It has the opposite direction, but it still has the same length.      This does both of the previous things! The scales by a factor of , and the negative sign changes the direction.   "
},
{
  "id": "subsec-scalar-multiplication-9",
  "level": "2",
  "url": "subsec-scalar-multiplication.html#subsec-scalar-multiplication-9",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "zero vector "
},
{
  "id": "fact-vector-properties",
  "level": "2",
  "url": "subsec-scalar-multiplication.html#fact-vector-properties",
  "type": "Fact",
  "number": "2.1.10",
  "title": "Algebraic Properties of Vectors.",
  "body": " Algebraic Properties of Vectors   For all , , and in and all scalars and :  (commutativity)  (associativity)   (all of the components cancel)  (distribute the scalar to both vectors)  (distribute the vector to both scalars)  (group the scalars together)      "
},
{
  "id": "subsec-linear-combinations",
  "level": "1",
  "url": "subsec-linear-combinations.html",
  "type": "Subsection",
  "number": "2.1.3",
  "title": "Linear Combinations and Vector Equations",
  "body": " Linear Combinations and Vector Equations  Now that we know how to add vectors and multiply a vector by a scalar, we are able to form a linear combination of vectors! Using linear combinations, we can represent a linear system as a vector equation, where we are solving for the weights.    Watch this first. The notes from the video are typed up below.     A linear combination is just a sum of multiples of vectors.   Linear Combination   Given vectors in and scalars , the vector is called a linear combination of with weights  .     A Linear Combination   Compute the linear combination . What are the weights?     The weights are , , and . Be careful with the last two! There is no number in front of the second vector, but we can think of it as being multiplied by . Subtracting the third vector is the same as multiplying it by .     Is a Linear Combination?   Let , , and . Can be written as a linear combination of and ?    Step 1: Write the question as an equation  What are we really asking?   We are asking if there is an and that we can use as the weights, so that      Step 2: Turn it into a linear system  Simplify the left side, and match up the components.   Multiply in and , and add the two vectors together: The components have to be equal, so we get a system of three equations:      Step 3: Write the augmented matrix  What do you notice about the columns?    The first column is exactly , the second column is , and the column on the right is !! So next time, we can skip straight to this step.     Step 4: Check if the system is consistent  Get the matrix into echelon form. This is really great practice, so try it on your own first!   We start with Make zeros below the first pivot, using and : Make a zero below the second pivot, using : The last row has all zeros to the left of the bar, so everything depends on the entry to the right of the bar. We have to compute it! It is , so the system is consistent . (If it were nonzero, the system would be inconsistent.)  We can solve for and , so yes ! can be written as a linear combination of and .     Step 5: Take it a step further  We already answered the question, but what are the weights?   Row 2 says , so . Then row 1 says , so . We can check that it works:       Vector Equation   The vector equation  has the same solution set as the linear system with augmented matrix   Note: The vectors in the matrix are representing the columns .     From a Vector Equation to a Linear System   Write an augmented matrix and a linear system that are equivalent to the vector equation:     The vector that goes with is the first column, the vector that goes with is the second column, and the vector on the right side goes after the bar: Then each row gives an equation:       Summary of Main Ideas    A linear combination is a sum of multiples of vectors. The multiples are the weights.  A vector equation, a linear system, and an augmented matrix are three ways of writing the same thing. You will want to get good at going back and forth between them!  To check if is a linear combination of some vectors, put the vectors in the columns with after the bar, and see if the system is consistent.       "
},
{
  "id": "video-subsec-linear-combinations",
  "level": "2",
  "url": "subsec-linear-combinations.html#video-subsec-linear-combinations",
  "type": "Figure",
  "number": "2.1.11",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-linear-combination",
  "level": "2",
  "url": "subsec-linear-combinations.html#def-linear-combination",
  "type": "Definition",
  "number": "2.1.12",
  "title": "Linear Combination.",
  "body": " Linear Combination   Given vectors in and scalars , the vector is called a linear combination of with weights  .   "
},
{
  "id": "ex-linear-combination",
  "level": "2",
  "url": "subsec-linear-combinations.html#ex-linear-combination",
  "type": "Example",
  "number": "2.1.13",
  "title": "A Linear Combination.",
  "body": " A Linear Combination   Compute the linear combination . What are the weights?     The weights are , , and . Be careful with the last two! There is no number in front of the second vector, but we can think of it as being multiplied by . Subtracting the third vector is the same as multiplying it by .   "
},
{
  "id": "ex-is-b-a-combination",
  "level": "2",
  "url": "subsec-linear-combinations.html#ex-is-b-a-combination",
  "type": "Example",
  "number": "2.1.14",
  "title": "Is <span class=\"process-math\">\\(\\vec{b}\\)<\/span> a Linear Combination?",
  "body": " Is a Linear Combination?   Let , , and . Can be written as a linear combination of and ?    Step 1: Write the question as an equation  What are we really asking?   We are asking if there is an and that we can use as the weights, so that      Step 2: Turn it into a linear system  Simplify the left side, and match up the components.   Multiply in and , and add the two vectors together: The components have to be equal, so we get a system of three equations:      Step 3: Write the augmented matrix  What do you notice about the columns?    The first column is exactly , the second column is , and the column on the right is !! So next time, we can skip straight to this step.     Step 4: Check if the system is consistent  Get the matrix into echelon form. This is really great practice, so try it on your own first!   We start with Make zeros below the first pivot, using and : Make a zero below the second pivot, using : The last row has all zeros to the left of the bar, so everything depends on the entry to the right of the bar. We have to compute it! It is , so the system is consistent . (If it were nonzero, the system would be inconsistent.)  We can solve for and , so yes ! can be written as a linear combination of and .     Step 5: Take it a step further  We already answered the question, but what are the weights?   Row 2 says , so . Then row 1 says , so . We can check that it works:     "
},
{
  "id": "def-vector-equation",
  "level": "2",
  "url": "subsec-linear-combinations.html#def-vector-equation",
  "type": "Definition",
  "number": "2.1.15",
  "title": "Vector Equation.",
  "body": " Vector Equation   The vector equation  has the same solution set as the linear system with augmented matrix   Note: The vectors in the matrix are representing the columns .   "
},
{
  "id": "ex-vector-equation",
  "level": "2",
  "url": "subsec-linear-combinations.html#ex-vector-equation",
  "type": "Example",
  "number": "2.1.16",
  "title": "From a Vector Equation to a Linear System.",
  "body": " From a Vector Equation to a Linear System   Write an augmented matrix and a linear system that are equivalent to the vector equation:     The vector that goes with is the first column, the vector that goes with is the second column, and the vector on the right side goes after the bar: Then each row gives an equation:    "
},
{
  "id": "practice-2-1",
  "level": "1",
  "url": "practice-2-1.html",
  "type": "Exercises",
  "number": "2.1.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Adding and Scaling Vectors   Let and . Compute and . Then sketch all four vectors in the plane.         Four vectors drawn from the origin: v = (1, 2), w = (2, -1), v + w = (3, 1), and 2v - w = (0, 5).   Notice that is the diagonal of the parallelogram with sides and . To get on the graph, stretch to twice its length, flip , and add those.     Is It a Linear Combination?   Can be written as a linear combination of and ?    We are asking if there is a solution to the vector equation Put the vectors in the columns of an augmented matrix: Using : Using : Using : The last row says , so the system is inconsistent. The answer is no !     Every Vector, in Infinitely Many Ways   Show that every vector in can be written as a linear combination of , , and in infinitely many ways.    The vector equation is We leave and as letters, because we want this to work for every vector. The augmented matrix is Using , we get echelon form (and it is even in reduced echelon form):   Now we ask two questions:  Is it consistent? Yes, always! Both rows have a pivot before the bar, so we never get a row that is all zeros before the bar with a nonzero number after it. It doesn't matter what and are.  How many solutions are there? There is no pivot in the third column, so is a free variable, and there are infinitely many solutions.  So every vector in can be written as a linear combination of these three vectors in infinitely many ways. The weights are and , where is any real number.        "
},
{
  "id": "prac-2-geometry",
  "level": "2",
  "url": "practice-2-1.html#prac-2-geometry",
  "type": "Exercise",
  "number": "2.1.4.1",
  "title": "Adding and Scaling Vectors.",
  "body": " Adding and Scaling Vectors   Let and . Compute and . Then sketch all four vectors in the plane.         Four vectors drawn from the origin: v = (1, 2), w = (2, -1), v + w = (3, 1), and 2v - w = (0, 5).   Notice that is the diagonal of the parallelogram with sides and . To get on the graph, stretch to twice its length, flip , and add those.   "
},
{
  "id": "prac-2-combination",
  "level": "2",
  "url": "practice-2-1.html#prac-2-combination",
  "type": "Exercise",
  "number": "2.1.4.2",
  "title": "Is It a Linear Combination?",
  "body": " Is It a Linear Combination?   Can be written as a linear combination of and ?    We are asking if there is a solution to the vector equation Put the vectors in the columns of an augmented matrix: Using : Using : Using : The last row says , so the system is inconsistent. The answer is no !   "
},
{
  "id": "prac-2-infinitely-many",
  "level": "2",
  "url": "practice-2-1.html#prac-2-infinitely-many",
  "type": "Exercise",
  "number": "2.1.4.3",
  "title": "Every Vector, in Infinitely Many Ways.",
  "body": " Every Vector, in Infinitely Many Ways   Show that every vector in can be written as a linear combination of , , and in infinitely many ways.    The vector equation is We leave and as letters, because we want this to work for every vector. The augmented matrix is Using , we get echelon form (and it is even in reduced echelon form):   Now we ask two questions:  Is it consistent? Yes, always! Both rows have a pivot before the bar, so we never get a row that is all zeros before the bar with a nonzero number after it. It doesn't matter what and are.  How many solutions are there? There is no pivot in the third column, so is a free variable, and there are infinitely many solutions.  So every vector in can be written as a linear combination of these three vectors in infinitely many ways. The weights are and , where is any real number.   "
},
{
  "id": "homework-2-1",
  "level": "1",
  "url": "homework-2-1.html",
  "type": "Exercises",
  "number": "2.1.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Adding and Scaling Vectors   Let and . Sketch , , , and in the Euclidean plane. Then compute and algebraically, and verify that your answers match your sketch.   and    Every Vector, in Infinitely Many Ways   Show that every vector in can be written as a linear combination of , , and in infinitely many ways. Start your work by writing and labelling the appropriate vector equation in the form .   The weights are and , where is free.       "
},
{
  "id": "hw-2-sketch",
  "level": "2",
  "url": "homework-2-1.html#hw-2-sketch",
  "type": "Exercise",
  "number": "2.1.5.1",
  "title": "Adding and Scaling Vectors.",
  "body": " Adding and Scaling Vectors   Let and . Sketch , , , and in the Euclidean plane. Then compute and algebraically, and verify that your answers match your sketch.   and  "
},
{
  "id": "hw-2-infinitely-many",
  "level": "2",
  "url": "homework-2-1.html#hw-2-infinitely-many",
  "type": "Exercise",
  "number": "2.1.5.2",
  "title": "Every Vector, in Infinitely Many Ways.",
  "body": " Every Vector, in Infinitely Many Ways   Show that every vector in can be written as a linear combination of , , and in infinitely many ways. Start your work by writing and labelling the appropriate vector equation in the form .   The weights are and , where is free.  "
},
{
  "id": "subsec-span",
  "level": "1",
  "url": "subsec-span.html",
  "type": "Subsection",
  "number": "2.2.1",
  "title": "Span",
  "body": " Span  The idea of a span is pretty simple, but we will see that understanding the span takes more work. We are just taking all linear combinations of a set of vectors to get the span.    Watch this first. The notes from the video are typed up below.      Exploring all combinations of two vectors  Before we define span, let's explore with our recurring vector, , and the vector . We will build up the picture in three steps.   First, take all multiples of . We can plot and , but why stop there? Let's plot for all real numbers . A positive gives a vector in the same direction as , and a negative gives a vector in the opposite direction. So gives all vectors along the line through the origin in the direction of .   The vectors v = (1, 2), 2v, and -2v all lie on one line through the origin.    Next, add to all of those. If we place on top of , we get to the tip of . We can do the same thing with , with , or with any vector along the line . The tips of all of these vectors make a second line, parallel to the first:   Copies of w = (-1, 1) start at several points on the line of multiples of v. Their tips make a second line parallel to the first.    Last, use all multiples of , too. Now add to for all real numbers and . Starting at the tip of , the vectors make a line in the direction of . Starting at the tip of , we get another line, . We can do this at every point along , and the lines fill in the entire plane!!   Many parallel lines in the direction of w, one through each multiple of v, filling in the whole plane.   We would say that and  span the entire -plane.    Span   If are vectors in , the set of all linear combinations of is denoted . It is referred to as the subspace of spanned by  . That is,     The bar in the middle means such that. So this says: all vectors such that is a linear combination of the given vectors.   Finding Vectors in a Span   Find four vectors in .    We want any vectors in the form . So we just choose different values of and ! There are infinitely many choices. Here are four:  , :  , :  , :  , :  Notice that the last two are the vectors we started with! The vectors in the original set are always in the span.    Now you might ask, what does the entire span look like? Would we get all vectors in the -plane? That's what the next page is all about!    Summary of Main Ideas    The span of a set of vectors is the set of all linear combinations of those vectors.  To find a vector in the span, choose any weights you want.  The original vectors are always in their own span.       "
},
{
  "id": "video-subsec-span",
  "level": "2",
  "url": "subsec-span.html#video-subsec-span",
  "type": "Figure",
  "number": "2.2.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-span",
  "level": "2",
  "url": "subsec-span.html#def-span",
  "type": "Definition",
  "number": "2.2.2",
  "title": "Span.",
  "body": " Span   If are vectors in , the set of all linear combinations of is denoted . It is referred to as the subspace of spanned by  . That is,    "
},
{
  "id": "ex-vectors-in-span",
  "level": "2",
  "url": "subsec-span.html#ex-vectors-in-span",
  "type": "Example",
  "number": "2.2.3",
  "title": "Finding Vectors in a Span.",
  "body": " Finding Vectors in a Span   Find four vectors in .    We want any vectors in the form . So we just choose different values of and ! There are infinitely many choices. Here are four:  , :  , :  , :  , :  Notice that the last two are the vectors we started with! The vectors in the original set are always in the span.   "
},
{
  "id": "subsec-what-span-looks-like",
  "level": "1",
  "url": "subsec-what-span-looks-like.html",
  "type": "Subsection",
  "number": "2.2.2",
  "title": "What Does a Span Look Like?",
  "body": " What Does a Span Look Like?   We want to understand what the subspace spanned by vectors might look like. We consider simple cases, where we have between 1 and 3 vectors living in either or . We will see examples where the span is a point, a line, a plane, and a 3D space!   These notes go beyond the video. Watch the video first for the main idea. Then use the pictures, interactive graphs, and extra examples below to build a deeper understanding of what a span looks like.    Watch this first. The notes below cover the video and then go further.       Span in   Span in   The span of vectors in is either:  a point (just the origin),  a line through the origin, or  a plane (all of ).      Let's see how each one happens.   Just the zero vector: a point  This happens in one special case, . The span is all multiples of the zero vector, but every multiple of is just ! For example, . So the only vector in the span is the zero vector, which is the point at the origin.   A single point at the origin.     One nonzero vector: a line  The span of one nonzero vector is all scalar multiples of . When we multiply by , we are just scaling its length (and flipping the direction if is negative). So is always on the line through the origin in the direction of .  For example, if , then So the span is all of the points in the form , which is a line!   One vector v from the origin. Its span is the line through the origin in the direction of v.     Try it! Move , and change . Can you ever get off of the line? You can drag the round handles, or use the number boxes and sliders.    Two vectors on the same line: still a line  Now take two vectors, but suppose is a multiple of . We say the vectors are collinear , which means they lie on the same line. When you take linear combinations of them, you just keep getting things on that same line! So even though there are two vectors, the span is still just a line. The second vector is redundant . It doesn't add anything new to the span.   Vectors v and w = -2v point in opposite directions along the same line through the origin. Their span is that line.     Try it! In this graph, can only slide along the line through . Drag or change and , and it will color in everywhere you've been. Can you get it to leave the line? You can drag the round handles, or use the number boxes and sliders.    Two vectors not on the same line: the whole plane  If and do not lie on the same line, then they give us two different directions to move in. We can go as far as we want in the direction of , and then as far as we want in the direction of . As we keep adding different multiples of and together, we fill in the entire plane, just like we saw on the last page!!   Vectors v and w point in different directions. Lines in the direction of w through every multiple of v fill the whole plane.     Try it! Drag around, and it will color in everywhere you've been. Is there anywhere you can't reach? Then try moving onto the same line as , and see what happens to the span. You can drag the round handles, or use the number boxes and sliders. Or press Sweep, and watch the lines fill in the plane!   What about three or more vectors in ? Once two of them are not on the same line, we already have all of . There is no way to get anything more in the span!     Span in   Span in   The span of vectors in is either:  a point (just the origin): ,  a line through the origin: for example, with nonzero,  a plane through the origin: for example, with and nonzero and not on the same line, or  3D space (all of ): for example, with all three nonzero and not on the same plane.      Getting a point or a line works the same way as in . They just live in a different space! For the pictures, we will use the vectors from the video:    One nonzero vector: a line in   is all vectors in the form . This is the line through the origin in the direction of . If we add more vectors on this same line, like , the span is still just this line.   In three dimensions, the span of v = (1, 1, 1) is a line through the origin.     Two vectors not on the same line: a plane in   and are not multiples of each other, so they don't lie on the same line. There is a unique plane through the origin that both of them lie on, and the span is exactly that plane:   A tilted, see-through plane through the origin. The vectors v = (1, 1, 1) and w = (1, 2, 3) both lie flat in it.   Imagine changing and in . The tip of the vector moves all around the plane, but it never comes off of it. In the video, this is the part where the graph is moving.   Careful! This is a plane in  . It is not  , even though they are both planes. The vectors here have three components, so everything in the span lives in .    Three vectors on the same plane: still just that plane  Three vectors do not automatically give you all of ! For example, let's add in a third vector, . This is just , so it was already in . It lies on the same plane as and . (We say the three vectors are coplanar .)   The same plane, with v, w, and v + w all lying flat in it. The vector v + w is the diagonal of the parallelogram made by v and w.   Any combination of these three vectors stays on the plane. So the third vector is redundant, and which is still a plane in .    Three vectors not on the same plane: all of  So what does it take to get all of ? Any two vectors lie on a plane together, so we need a third vector that does not lie on that plane. The vector sticks out of the plane:   The plane containing v and w, with a third vector u sticking out of it. Parallel lines in the direction of u pass through many points of the plane.   Now we look at all combinations . Here is how to picture it:  Using , we can get to any point on the plane.  From that point, adding multiples of gives us a whole line in the direction of through that point.  We can do this at every point on the plane, and all of those lines together fill in the entire 3D space!!  So is all of . And if the vectors live in , we can't get anything more than that, no matter how many vectors we add.    Every Span Goes Through the Origin  If you make all of the weights , you get . So is in every span! Since this is always true, we often leave out through the origin when we describe a span, and just say a line in or a plane in .   If you want a line that does not go through the origin, you can shift it by another vector, like . But that is not a span.      What is This Span?   The Big Idea   The number of vectors doesn't tell you the span. What matters is whether each new vector points somewhere the others can't already reach.  If it does, the span grows: from a point, to a line, to a plane, to all of !  If it doesn't, the new vector is redundant, and the span stays the same.  So to describe a span, go through the vectors and remove any that are redundant.    Describing Spans in   Give a geometric description of each span. Your answer should look like a line in or all of .      A line in . One nonzero vector gives us a line, and the second one doesn't add to it. The vector is a multiple of , so it is redundant. Another way to say this is that is already in .     Still a line in ! There are three vectors, but they are all multiples of each other, so they are all on the same line.     All of . These vectors are not multiples of each other, so they are not on the same line. The second vector adds another dimension to the span.     All of . The first two vectors already get us all of , so there is no way to get anything more in the span.     Describing Spans in   Give a geometric description of each span. These get harder as you go!     A line in . The vector is , so it is already on the line, and it does not change the span.     A line in . The line already contains the origin, so adding in won't change anything. In fact, will never change a span, unless it's the only vector in the set!      A plane in . The two vectors are not multiples of each other, so they are not on the same line.  We can even write out what the points on this plane look like: So the plane is all of the points in the form .       A plane in . The first two vectors are the ones from the last part, so they give us a plane. It takes some work to see that the third vector does not add to the span! It is not a multiple of either of the other two, but it is a linear combination of them: So it is on the same plane as the first two vectors, and it is redundant!  It's hard to just see this one. Soon, we will learn a test that can find it for us.       All of !! The first two vectors give us a plane, so we need to check whether is on it.  From part (c), the points on the plane are in the form . To get , the last component says . Then the second component says , so . But then the first component is , not . So is not on the plane, and with three vectors that don't lie on the same plane, we get all of .       Summary of Main Ideas  To describe a span:  Remove any redundant vectors. These are the vectors that don't add anything new to the span.    Count how many vectors are left.   None (we only had the zero vector): a point  One: a line  Two: a plane  Three: 3D space     Say where it lives. This is the number of components in each vector. For example, a line in or a plane in .  A plane in is all of , and 3D space in is all of . You can't get any bigger than that!     Want to See It Another Way?  This is optional, but 3Blue1Brown is a math YouTuber with really well made videos that help you see the big ideas. They won't help you do the problems in this course, but they offer a unique perspective! Try Linear combinations, span, and basis vectors . (We will get to basis soon.)      "
},
{
  "id": "video-subsec-what-span-looks-like",
  "level": "2",
  "url": "subsec-what-span-looks-like.html#video-subsec-what-span-looks-like",
  "type": "Figure",
  "number": "2.2.4",
  "title": "",
  "body": " Watch this first. The notes below cover the video and then go further.   "
},
{
  "id": "fact-span-r2",
  "level": "2",
  "url": "subsec-what-span-looks-like.html#fact-span-r2",
  "type": "Fact",
  "number": "2.2.5",
  "title": "Span in <span class=\"process-math\">\\(\\R^2\\)<\/span>.",
  "body": " Span in   The span of vectors in is either:  a point (just the origin),  a line through the origin, or  a plane (all of ).     "
},
{
  "id": "par-r2-collinear-2",
  "level": "2",
  "url": "subsec-what-span-looks-like.html#par-r2-collinear-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "collinear redundant "
},
{
  "id": "fact-span-r3",
  "level": "2",
  "url": "subsec-what-span-looks-like.html#fact-span-r3",
  "type": "Fact",
  "number": "2.2.6",
  "title": "Span in <span class=\"process-math\">\\(\\R^3\\)<\/span>.",
  "body": " Span in   The span of vectors in is either:  a point (just the origin): ,  a line through the origin: for example, with nonzero,  a plane through the origin: for example, with and nonzero and not on the same line, or  3D space (all of ): for example, with all three nonzero and not on the same plane.     "
},
{
  "id": "par-r3-coplanar-2",
  "level": "2",
  "url": "subsec-what-span-looks-like.html#par-r3-coplanar-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "coplanar "
},
{
  "id": "rem-through-origin",
  "level": "2",
  "url": "subsec-what-span-looks-like.html#rem-through-origin",
  "type": "Remark",
  "number": "2.2.7",
  "title": "Every Span Goes Through the Origin.",
  "body": " Every Span Goes Through the Origin  If you make all of the weights , you get . So is in every span! Since this is always true, we often leave out through the origin when we describe a span, and just say a line in or a plane in .   If you want a line that does not go through the origin, you can shift it by another vector, like . But that is not a span.  "
},
{
  "id": "ex-describe-span-r2",
  "level": "2",
  "url": "subsec-what-span-looks-like.html#ex-describe-span-r2",
  "type": "Example",
  "number": "2.2.8",
  "title": "Describing Spans in <span class=\"process-math\">\\(\\R^2\\)<\/span>.",
  "body": " Describing Spans in   Give a geometric description of each span. Your answer should look like a line in or all of .      A line in . One nonzero vector gives us a line, and the second one doesn't add to it. The vector is a multiple of , so it is redundant. Another way to say this is that is already in .     Still a line in ! There are three vectors, but they are all multiples of each other, so they are all on the same line.     All of . These vectors are not multiples of each other, so they are not on the same line. The second vector adds another dimension to the span.     All of . The first two vectors already get us all of , so there is no way to get anything more in the span.   "
},
{
  "id": "ex-describe-span-r3",
  "level": "2",
  "url": "subsec-what-span-looks-like.html#ex-describe-span-r3",
  "type": "Example",
  "number": "2.2.9",
  "title": "Describing Spans in <span class=\"process-math\">\\(\\R^3\\)<\/span>.",
  "body": " Describing Spans in   Give a geometric description of each span. These get harder as you go!     A line in . The vector is , so it is already on the line, and it does not change the span.     A line in . The line already contains the origin, so adding in won't change anything. In fact, will never change a span, unless it's the only vector in the set!      A plane in . The two vectors are not multiples of each other, so they are not on the same line.  We can even write out what the points on this plane look like: So the plane is all of the points in the form .       A plane in . The first two vectors are the ones from the last part, so they give us a plane. It takes some work to see that the third vector does not add to the span! It is not a multiple of either of the other two, but it is a linear combination of them: So it is on the same plane as the first two vectors, and it is redundant!  It's hard to just see this one. Soon, we will learn a test that can find it for us.       All of !! The first two vectors give us a plane, so we need to check whether is on it.  From part (c), the points on the plane are in the form . To get , the last component says . Then the second component says , so . But then the first component is , not . So is not on the plane, and with three vectors that don't lie on the same plane, we get all of .    "
},
{
  "id": "note-3b1b-span",
  "level": "2",
  "url": "subsec-what-span-looks-like.html#note-3b1b-span",
  "type": "Note",
  "number": "2.2.10",
  "title": "Want to See It Another Way?",
  "body": " Want to See It Another Way?  This is optional, but 3Blue1Brown is a math YouTuber with really well made videos that help you see the big ideas. They won't help you do the problems in this course, but they offer a unique perspective! Try Linear combinations, span, and basis vectors . (We will get to basis soon.)  "
},
{
  "id": "practice-2-2",
  "level": "1",
  "url": "practice-2-2.html",
  "type": "Exercises",
  "number": "2.2.3",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Describing a Span   Give a geometric description of each span.     A point in . This is just , which is only the origin.     A line in . The second vector is a multiple of the first, so it is redundant.     All of ! The two vectors are linearly independent.     All of . The first two vectors already give us everything in , and we can't add more.     A line in . The zero vector doesn't add to the span, so this is just .        "
},
{
  "id": "prac-2-span",
  "level": "2",
  "url": "practice-2-2.html#prac-2-span",
  "type": "Exercise",
  "number": "2.2.3.1",
  "title": "Describing a Span.",
  "body": " Describing a Span   Give a geometric description of each span.     A point in . This is just , which is only the origin.     A line in . The second vector is a multiple of the first, so it is redundant.     All of ! The two vectors are linearly independent.     All of . The first two vectors already give us everything in , and we can't add more.     A line in . The zero vector doesn't add to the span, so this is just .   "
},
{
  "id": "homework-2-2",
  "level": "1",
  "url": "homework-2-2.html",
  "type": "Exercises",
  "number": "2.2.4",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    The zero vector is in the span of any set of vectors.  True    If and are nonzero vectors in , then is always a plane.  False    The span of three nonzero vectors in is always all of .  False    A plane through the origin in is the same thing as .  False     Linear Combinations and Span   Let , , and .    Find four different vectors in . For each one, say which weights you used.  Answers will vary. Any vectors in the form work, such as , , , and .    Can be written as a linear combination of and ? Start by writing a vector equation. If the answer is yes, find the weights.  Yes,     Describing a Span   Provide a geometric description of each span. In each part, it will either be a point, a line, a plane, or a 3D space, and it will live in either or . So a sample answer would look like a plane in . Justify your response, perhaps by removing any redundant vectors first.     A plane in     A line in     A plane, which is all of     A line in     3D space, which is all of        "
},
{
  "id": "hw-2-true-false",
  "level": "2",
  "url": "homework-2-2.html#hw-2-true-false",
  "type": "Exercise",
  "number": "2.2.4.1",
  "title": "True or False.",
  "body": " True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    The zero vector is in the span of any set of vectors.  True    If and are nonzero vectors in , then is always a plane.  False    The span of three nonzero vectors in is always all of .  False    A plane through the origin in is the same thing as .  False   "
},
{
  "id": "hw-2-combination",
  "level": "2",
  "url": "homework-2-2.html#hw-2-combination",
  "type": "Exercise",
  "number": "2.2.4.2",
  "title": "Linear Combinations and Span.",
  "body": " Linear Combinations and Span   Let , , and .    Find four different vectors in . For each one, say which weights you used.  Answers will vary. Any vectors in the form work, such as , , , and .    Can be written as a linear combination of and ? Start by writing a vector equation. If the answer is yes, find the weights.  Yes,   "
},
{
  "id": "hw-2-span",
  "level": "2",
  "url": "homework-2-2.html#hw-2-span",
  "type": "Exercise",
  "number": "2.2.4.3",
  "title": "Describing a Span.",
  "body": " Describing a Span   Provide a geometric description of each span. In each part, it will either be a point, a line, a plane, or a 3D space, and it will live in either or . So a sample answer would look like a plane in . Justify your response, perhaps by removing any redundant vectors first.     A plane in     A line in     A plane, which is all of     A line in     3D space, which is all of   "
},
{
  "id": "subsec-linear-independence",
  "level": "1",
  "url": "subsec-linear-independence.html",
  "type": "Subsection",
  "number": "2.3.1",
  "title": "Linear Independence",
  "body": " Linear Independence  In our quest to get rid of redundant vectors in a spanning set, we define what it means for a set of vectors to be linearly independent or linearly dependent. If the set is linearly dependent, then we know there are redundant vectors that don't add to the span and can be removed. (But we have to be careful about which vector we remove!)    Watch this first. The notes from the video are typed up below.      Redundant Vectors   If a vector can be written as a linear combination of , then In other words, is redundant and does not add to the span.     Finding a Redundant Vector   Describe .    Step 1: Look at the first two vectors  What is the span of just the first two vectors?   The first two vectors don't lie on the same line, because they are not scalar multiples of each other. So their span is a plane in .     Step 2: Check if the third vector adds anything  Can you write the third vector as a linear combination of the first two?   We could solve the vector equation, but we can just eyeball this one: So the third vector is already in the span of the first two. It is redundant! Therefore which is a plane in .     This idea of a redundant vector naturally leads to our next definition.   Linearly Dependent and Linearly Independent   A set of vectors in is linearly dependent if one of the vectors is a linear combination of the other vectors in the set. That is, for some , Otherwise, the set of vectors is linearly independent .    It's almost harder to write this out mathematically than it is to say it! The right side is just a linear combination of all of the vectors, except that we skip . Another way of saying this is that is in the span of all the other vectors, so is redundant.  For example, the set from , , is linearly dependent, because the third vector is a linear combination of the other two.   Equivalent Definition of Linear Dependence and Independence   A set of vectors is linearly dependent if there are scalars that are not all zero where The set is linearly independent if the only solution to is . (We call this the trivial solution .)    We will use this version more often than the original, because it's a little bit easier to work with! But why do the two definitions say the same thing?   Why are the Definitions Equivalent?    Suppose is a linear combination of the other vectors. How do we get a combination of all of the vectors that equals ?    Start with the equation from the first definition, and subtract from both sides: This is a linear combination of all of the vectors that gives us the zero vector. The weight on is , which is not zero. So the weights are not all zero!      Try this one yourself! Can you go backwards? Suppose , and some weight is not zero. Show that is a linear combination of the other vectors.    Move to the other side, so that equals the sum of all of the other terms. Since is not zero, we can divide both sides by . That solves for as a linear combination of the other vectors.       Summary of Main Ideas    A set is linearly dependent if at least one vector is redundant, meaning it is a linear combination of the others. If no vector is redundant, the set is linearly independent.  To check, look at . If the only solution is all zeros, the set is linearly independent. If there is any other solution, it is linearly dependent.       "
},
{
  "id": "video-subsec-linear-independence",
  "level": "2",
  "url": "subsec-linear-independence.html#video-subsec-linear-independence",
  "type": "Figure",
  "number": "2.3.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "fact-redundant",
  "level": "2",
  "url": "subsec-linear-independence.html#fact-redundant",
  "type": "Fact",
  "number": "2.3.2",
  "title": "Redundant Vectors.",
  "body": " Redundant Vectors   If a vector can be written as a linear combination of , then In other words, is redundant and does not add to the span.   "
},
{
  "id": "ex-redundant",
  "level": "2",
  "url": "subsec-linear-independence.html#ex-redundant",
  "type": "Example",
  "number": "2.3.3",
  "title": "Finding a Redundant Vector.",
  "body": " Finding a Redundant Vector   Describe .    Step 1: Look at the first two vectors  What is the span of just the first two vectors?   The first two vectors don't lie on the same line, because they are not scalar multiples of each other. So their span is a plane in .     Step 2: Check if the third vector adds anything  Can you write the third vector as a linear combination of the first two?   We could solve the vector equation, but we can just eyeball this one: So the third vector is already in the span of the first two. It is redundant! Therefore which is a plane in .    "
},
{
  "id": "def-linear-dependence",
  "level": "2",
  "url": "subsec-linear-independence.html#def-linear-dependence",
  "type": "Definition",
  "number": "2.3.4",
  "title": "Linearly Dependent and Linearly Independent.",
  "body": " Linearly Dependent and Linearly Independent   A set of vectors in is linearly dependent if one of the vectors is a linear combination of the other vectors in the set. That is, for some , Otherwise, the set of vectors is linearly independent .   "
},
{
  "id": "fact-equivalent-definition",
  "level": "2",
  "url": "subsec-linear-independence.html#fact-equivalent-definition",
  "type": "Fact",
  "number": "2.3.5",
  "title": "Equivalent Definition of Linear Dependence and Independence.",
  "body": " Equivalent Definition of Linear Dependence and Independence   A set of vectors is linearly dependent if there are scalars that are not all zero where The set is linearly independent if the only solution to is . (We call this the trivial solution .)   "
},
{
  "id": "ex-why-equivalent",
  "level": "2",
  "url": "subsec-linear-independence.html#ex-why-equivalent",
  "type": "Example",
  "number": "2.3.6",
  "title": "Why are the Definitions Equivalent?",
  "body": " Why are the Definitions Equivalent?    Suppose is a linear combination of the other vectors. How do we get a combination of all of the vectors that equals ?    Start with the equation from the first definition, and subtract from both sides: This is a linear combination of all of the vectors that gives us the zero vector. The weight on is , which is not zero. So the weights are not all zero!      Try this one yourself! Can you go backwards? Suppose , and some weight is not zero. Show that is a linear combination of the other vectors.    Move to the other side, so that equals the sum of all of the other terms. Since is not zero, we can divide both sides by . That solves for as a linear combination of the other vectors.    "
},
{
  "id": "subsec-pivot-test",
  "level": "1",
  "url": "subsec-pivot-test.html",
  "type": "Subsection",
  "number": "2.3.2",
  "title": "Pivot Test for Linear Independence",
  "body": " Pivot Test for Linear Independence  You can't always just eyeball it! But we have a definite way of determining if a set is linearly independent or not, and we don't even have to finish solving for the weights. We get the matrix into echelon form, and a pivot-free column tells us that the set is linearly dependent!    Watch this first. The notes from the video are typed up below.      Using the Definition: Set 1   Determine if the set is linearly dependent or linearly independent.     Step 1: Write the vector equation  What equation do we need to solve?   We want to know if there are nonzero solutions to If there are, the set is linearly dependent. Otherwise, it is linearly independent.     Step 2: Get the augmented matrix into echelon form  Put the vectors in the columns, with the zero vector on the right.   The columns go with , , and : Using : Using : Using , we get echelon form:      Step 3: Look at the pivots  How many solutions are there? What does that tell us about the set?   There is a pivot in every column, so there is just one unique solution. We already know that is a solution, so that must be the only one! Therefore the set is linearly independent .      Using the Definition: Set 2   Determine if the set is linearly dependent or linearly independent. If it is linearly dependent, provide a dependence relation , which is an equation where the weights are not all zero.     Step 1: Get the augmented matrix into echelon form  This time, we can skip straight to the augmented matrix. We can always do this going forward!    Using and : Using , we get echelon form:      Step 2: Look at the pivots  How many solutions are there? What does that tell us about the set?   The system is consistent. (It always will be, because we always have the zero solution!) There is no pivot in the third column, so there are infinitely many solutions. That means there are nonzero solutions, so the set is linearly dependent .     Step 3: Solve for the weights  To find the dependence relation, keep going to reduced echelon form.   We pick up from echelon form: Using : Using , we get reduced echelon form: The variable is free, so we solve for the others in terms of :  , so .  , so .  The solution set is , where is any real number.     Step 4: Write a dependence relation  We only need one specific solution. Choose any nonzero number for .   Let's pick , but you could have picked something else. Then and , and we get      Before you read the next box, look back at the two examples. What did the pivots tell us about whether the set was linearly dependent or independent? It turns out that those observations always work!!   Pivot Test for Linear Dependence   To determine if a set of vectors is linearly dependent or independent, consider the matrix where the vector is the th column of . Then the set is  linearly dependent if has a pivot-free column.  linearly independent if all columns of are pivot columns.      We don't even need the column of zeros on the right for this, since row operations never change it.   When You Can Eyeball It  Sometimes you can tell right away, without any row operations:   Two vectors are linearly dependent if one is a multiple of the other. If not, they are linearly independent.   A set with the zero vector is always linearly dependent. The zero vector is times any other vector, so it never adds to the span.   A set with more vectors than components is always linearly dependent! For example, three vectors in make a matrix with rows and columns. There can be at most one pivot in each row, so there aren't enough pivots for every column.       Summary of Main Ideas    Put the vectors in the columns of a matrix, and get it into echelon form.  If there is a pivot in every column, the set is linearly independent. If there is a pivot-free column, the set is linearly dependent.  If the set is linearly dependent, go to reduced echelon form, choose a nonzero value for a free variable, and write the dependence relation.       "
},
{
  "id": "video-subsec-pivot-test",
  "level": "2",
  "url": "subsec-pivot-test.html#video-subsec-pivot-test",
  "type": "Figure",
  "number": "2.3.7",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-pivot-independent",
  "level": "2",
  "url": "subsec-pivot-test.html#ex-pivot-independent",
  "type": "Example",
  "number": "2.3.8",
  "title": "Using the Definition: Set 1.",
  "body": " Using the Definition: Set 1   Determine if the set is linearly dependent or linearly independent.     Step 1: Write the vector equation  What equation do we need to solve?   We want to know if there are nonzero solutions to If there are, the set is linearly dependent. Otherwise, it is linearly independent.     Step 2: Get the augmented matrix into echelon form  Put the vectors in the columns, with the zero vector on the right.   The columns go with , , and : Using : Using : Using , we get echelon form:      Step 3: Look at the pivots  How many solutions are there? What does that tell us about the set?   There is a pivot in every column, so there is just one unique solution. We already know that is a solution, so that must be the only one! Therefore the set is linearly independent .    "
},
{
  "id": "ex-pivot-dependent",
  "level": "2",
  "url": "subsec-pivot-test.html#ex-pivot-dependent",
  "type": "Example",
  "number": "2.3.9",
  "title": "Using the Definition: Set 2.",
  "body": " Using the Definition: Set 2   Determine if the set is linearly dependent or linearly independent. If it is linearly dependent, provide a dependence relation , which is an equation where the weights are not all zero.     Step 1: Get the augmented matrix into echelon form  This time, we can skip straight to the augmented matrix. We can always do this going forward!    Using and : Using , we get echelon form:      Step 2: Look at the pivots  How many solutions are there? What does that tell us about the set?   The system is consistent. (It always will be, because we always have the zero solution!) There is no pivot in the third column, so there are infinitely many solutions. That means there are nonzero solutions, so the set is linearly dependent .     Step 3: Solve for the weights  To find the dependence relation, keep going to reduced echelon form.   We pick up from echelon form: Using : Using , we get reduced echelon form: The variable is free, so we solve for the others in terms of :  , so .  , so .  The solution set is , where is any real number.     Step 4: Write a dependence relation  We only need one specific solution. Choose any nonzero number for .   Let's pick , but you could have picked something else. Then and , and we get     "
},
{
  "id": "thm-pivot-test",
  "level": "2",
  "url": "subsec-pivot-test.html#thm-pivot-test",
  "type": "Theorem",
  "number": "2.3.10",
  "title": "Pivot Test for Linear Dependence.",
  "body": " Pivot Test for Linear Dependence   To determine if a set of vectors is linearly dependent or independent, consider the matrix where the vector is the th column of . Then the set is  linearly dependent if has a pivot-free column.  linearly independent if all columns of are pivot columns.     "
},
{
  "id": "rem-dependence-shortcuts",
  "level": "2",
  "url": "subsec-pivot-test.html#rem-dependence-shortcuts",
  "type": "Remark",
  "number": "2.3.11",
  "title": "When You <em class=\"emphasis\">Can<\/em> Eyeball It.",
  "body": " When You Can Eyeball It  Sometimes you can tell right away, without any row operations:   Two vectors are linearly dependent if one is a multiple of the other. If not, they are linearly independent.   A set with the zero vector is always linearly dependent. The zero vector is times any other vector, so it never adds to the span.   A set with more vectors than components is always linearly dependent! For example, three vectors in make a matrix with rows and columns. There can be at most one pivot in each row, so there aren't enough pivots for every column.    "
},
{
  "id": "practice-2-3",
  "level": "1",
  "url": "practice-2-3.html",
  "type": "Exercises",
  "number": "2.3.3",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Eyeball It!   Determine if each set of vectors is linearly independent or linearly dependent, without doing any row operations.     Linearly dependent. The second vector is times the first.     Linearly independent. There are two vectors, and they are not multiples of each other.     Linearly dependent. The first two vectors already span all of , so the third vector cannot add to the span. When there are more vectors than components, the set is always linearly dependent!     Linearly dependent. The zero vector doesn't add to the span. We can write , so it is a linear combination of the other vector.     Using the Pivot Test   Determine if the set of vectors is linearly independent or linearly dependent:     Put the vectors in the columns of a matrix, and get it into echelon form: Using : There is a pivot in every column, so the only solution to is . The set is linearly independent .  If it had been linearly dependent, we would keep going to reduced echelon form to find .        "
},
{
  "id": "prac-2-eyeball",
  "level": "2",
  "url": "practice-2-3.html#prac-2-eyeball",
  "type": "Exercise",
  "number": "2.3.3.1",
  "title": "Eyeball It!",
  "body": " Eyeball It!   Determine if each set of vectors is linearly independent or linearly dependent, without doing any row operations.     Linearly dependent. The second vector is times the first.     Linearly independent. There are two vectors, and they are not multiples of each other.     Linearly dependent. The first two vectors already span all of , so the third vector cannot add to the span. When there are more vectors than components, the set is always linearly dependent!     Linearly dependent. The zero vector doesn't add to the span. We can write , so it is a linear combination of the other vector.   "
},
{
  "id": "prac-2-pivot-test",
  "level": "2",
  "url": "practice-2-3.html#prac-2-pivot-test",
  "type": "Exercise",
  "number": "2.3.3.2",
  "title": "Using the Pivot Test.",
  "body": " Using the Pivot Test   Determine if the set of vectors is linearly independent or linearly dependent:     Put the vectors in the columns of a matrix, and get it into echelon form: Using : There is a pivot in every column, so the only solution to is . The set is linearly independent .  If it had been linearly dependent, we would keep going to reduced echelon form to find .   "
},
{
  "id": "homework-2-3",
  "level": "1",
  "url": "homework-2-3.html",
  "type": "Exercises",
  "number": "2.3.4",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Independent or Dependent, Without Row Operations   Determine whether each set of vectors is linearly independent or linearly dependent, without doing any row operations. Explain how you can tell.     Linearly dependent     Linearly dependent     Linearly independent     Linearly dependent     Finding a Dependence Relation   Determine if each set of vectors is a linearly independent or linearly dependent set. If the set is linearly dependent, state a dependence relation. (The dependence relation is in the form , where are not all zero.)     Linearly dependent. One dependence relation is . Any nonzero multiple of this also works.     Linearly dependent. One dependence relation is . Any nonzero multiple of this also works.     Linearly independent     When is the Set Dependent?   Find the value(s) of for which the set of vectors is linearly dependent:          "
},
{
  "id": "hw-2-inspection",
  "level": "2",
  "url": "homework-2-3.html#hw-2-inspection",
  "type": "Exercise",
  "number": "2.3.4.1",
  "title": "Independent or Dependent, Without Row Operations.",
  "body": " Independent or Dependent, Without Row Operations   Determine whether each set of vectors is linearly independent or linearly dependent, without doing any row operations. Explain how you can tell.     Linearly dependent     Linearly dependent     Linearly independent     Linearly dependent   "
},
{
  "id": "hw-2-dependence",
  "level": "2",
  "url": "homework-2-3.html#hw-2-dependence",
  "type": "Exercise",
  "number": "2.3.4.2",
  "title": "Finding a Dependence Relation.",
  "body": " Finding a Dependence Relation   Determine if each set of vectors is a linearly independent or linearly dependent set. If the set is linearly dependent, state a dependence relation. (The dependence relation is in the form , where are not all zero.)     Linearly dependent. One dependence relation is . Any nonzero multiple of this also works.     Linearly dependent. One dependence relation is . Any nonzero multiple of this also works.     Linearly independent   "
},
{
  "id": "hw-2-find-h",
  "level": "2",
  "url": "homework-2-3.html#hw-2-find-h",
  "type": "Exercise",
  "number": "2.3.4.3",
  "title": "When is the Set Dependent?",
  "body": " When is the Set Dependent?   Find the value(s) of for which the set of vectors is linearly dependent:     "
},
{
  "id": "subsec-basis",
  "level": "1",
  "url": "subsec-basis.html",
  "type": "Subsection",
  "number": "2.4.1",
  "title": "Basis for Subspaces",
  "body": " Basis for Subspaces  We want to get rid of redundant vectors when we take a span. A basis is a set of linearly independent vectors that spans a subspace. Basically, it doesn't contain any redundant vectors! In this video, we see what a basis is, and a way to always find one.    Watch this first. The notes from the video are typed up below.      Can we get rid of redundant vectors?  Let's recall an example. The vector is in the span of two other vectors, because So is redundant, and it does not add to the span: Even though we started with three vectors, the span is only a plane in . The two vectors that are left are linearly independent, and a plane is -dimensional.   In general, if is a linearly independent set, then the dimension of is equal to . Removing any of the vectors makes the span smaller! For example, if you remove one of the two vectors above, the span becomes a line.   Our goal: If is linearly dependent , can we figure out how to remove redundant vectors, so that the span stays the same and the set is linearly independent?   Basis  If is a linearly independent set, then we call a basis for .   So in the example we just discussed, is a basis for .   Exploration: Finding a Basis   Can we find a basis for the span of these vectors? That is, can we remove all of the redundant vectors?     Step 1: Write the vector equation  What does it mean for these vectors to be linearly dependent?  It means that there are nonzero solutions to     Step 2: Solve it  Put the vectors into an augmented matrix, and get it into reduced echelon form.  The columns go with : Using and : Using : Using and : There are pivots in columns 1 and 2, so and are free. Solving for the basic variables, we get and . The general solution is .    Step 3: Ignore the fourth vector  Setting is the same as ignoring . What happens if we do that?  The general solution becomes , so We can still make anything, so there are still nonzero solutions! That means is still linearly dependent. We're not done yet.    Step 4: Ignore the third vector  Now set too, so we ignore and .  Now and , so the only solution is the trivial one. That means is linearly independent! It's also a pretty easy check that removing and does not make the span smaller. So is a basis !    Step 5: Check that the span stays the same  Why didn't removing and make the span smaller?  We can use the general solution. If and , we get , so . If and , we get , so . Both of them are already in , so they are redundant.    What was really going on here? Look back at the matrix. Columns 3 and 4 did not have pivots, and those are exactly the vectors we removed! This always works.   Finding a Basis  To find a basis for , consider the matrix The vectors corresponding to pivot columns form a basis for . The pivot-free columns are redundant.    Use the Original Vectors!!  Putting the matrix in echelon form helps to identify the pivot columns, but row operations change the span of the columns. You must use the column vectors in the original matrix, before any row operations were done.  In our example, the pivots were in columns 1 and 2. So we go back to the original matrix, and the basis is . If we took the first two columns of the reduced matrix instead, we would get , which is not a basis for our span. It gives us a completely different plane!   It's also good to note that a basis is not unique. This is just one way of finding a basis!    Summary of Main Ideas    A basis is a set of linearly independent vectors that spans a subspace. It has no redundant vectors!  To find a basis, put the vectors into the columns of a matrix, get it into echelon form, and find the pivot columns.  The pivot columns tell you which vectors to use, but you must take them from the original set!!       "
},
{
  "id": "video-subsec-basis",
  "level": "2",
  "url": "subsec-basis.html#video-subsec-basis",
  "type": "Figure",
  "number": "2.4.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "subsec-basis-5",
  "level": "2",
  "url": "subsec-basis.html#subsec-basis-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "dimension "
},
{
  "id": "def-basis",
  "level": "2",
  "url": "subsec-basis.html#def-basis",
  "type": "Definition",
  "number": "2.4.2",
  "title": "Basis.",
  "body": " Basis  If is a linearly independent set, then we call a basis for .  "
},
{
  "id": "ex-basis-exploration",
  "level": "2",
  "url": "subsec-basis.html#ex-basis-exploration",
  "type": "Example",
  "number": "2.4.3",
  "title": "Exploration: Finding a Basis.",
  "body": " Exploration: Finding a Basis   Can we find a basis for the span of these vectors? That is, can we remove all of the redundant vectors?     Step 1: Write the vector equation  What does it mean for these vectors to be linearly dependent?  It means that there are nonzero solutions to     Step 2: Solve it  Put the vectors into an augmented matrix, and get it into reduced echelon form.  The columns go with : Using and : Using : Using and : There are pivots in columns 1 and 2, so and are free. Solving for the basic variables, we get and . The general solution is .    Step 3: Ignore the fourth vector  Setting is the same as ignoring . What happens if we do that?  The general solution becomes , so We can still make anything, so there are still nonzero solutions! That means is still linearly dependent. We're not done yet.    Step 4: Ignore the third vector  Now set too, so we ignore and .  Now and , so the only solution is the trivial one. That means is linearly independent! It's also a pretty easy check that removing and does not make the span smaller. So is a basis !    Step 5: Check that the span stays the same  Why didn't removing and make the span smaller?  We can use the general solution. If and , we get , so . If and , we get , so . Both of them are already in , so they are redundant.   "
},
{
  "id": "thm-find-basis",
  "level": "2",
  "url": "subsec-basis.html#thm-find-basis",
  "type": "Theorem",
  "number": "2.4.4",
  "title": "Finding a Basis.",
  "body": " Finding a Basis  To find a basis for , consider the matrix The vectors corresponding to pivot columns form a basis for . The pivot-free columns are redundant.  "
},
{
  "id": "warn-original-columns",
  "level": "2",
  "url": "subsec-basis.html#warn-original-columns",
  "type": "Warning",
  "number": "2.4.5",
  "title": "Use the Original Vectors!!",
  "body": " Use the Original Vectors!!  Putting the matrix in echelon form helps to identify the pivot columns, but row operations change the span of the columns. You must use the column vectors in the original matrix, before any row operations were done.  In our example, the pivots were in columns 1 and 2. So we go back to the original matrix, and the basis is . If we took the first two columns of the reduced matrix instead, we would get , which is not a basis for our span. It gives us a completely different plane!  "
},
{
  "id": "subsec-pivots-describe-span",
  "level": "1",
  "url": "subsec-pivots-describe-span.html",
  "type": "Subsection",
  "number": "2.4.2",
  "title": "Using Pivots to Describe a Span",
  "body": " Using Pivots to Describe a Span  The span of linearly independent vectors is a plane, which is -dimensional. But what does something like a -dimensional subspace really mean? We define dimension by how many vectors are in a basis, and that means we can find it by counting pivots!    Watch this first. The notes from the video are typed up below.      Find a Basis, and Describe the Span   Find a basis for the span, and then give a geometric description of the span.     Step 1: Find the pivots  Put the vectors in the columns of a matrix, and get it into echelon form.   Using and : Using , we get echelon form:     Step 2: Write the basis  Which vectors are in the basis?  The pivots are in columns 1 and 2. So we go back to columns 1 and 2 of the original matrix, and a basis is     Step 3: Describe the span  What is the dimension, and where does the span live?  There are vectors in the basis, so the span is -dimensional. In other words, it is a plane. The original vectors all have three components, so they live in , and the span also lives in . So the span is a plane living in .    We can summarize what we just did:   Pivot Test for a Geometric Description of a Span  Suppose are vectors living in . To give a geometric description of , consider the matrix Get into echelon form to identify how many pivot columns there are. If there are pivots, then is an -dimensional space living in .   Why is this true? See if you can figure it out before you read on. Here's a hint: it's related to the basis! If there are pivots, then the basis for the span has vectors. The number of vectors in a basis is the dimension, so the span is -dimensional. The span lives in , because the vectors themselves live in .   At the end of the day, it's all about counting the pivots in a matrix! We have words for the small ones: a -dimensional space is a line, and a -dimensional space is a plane. For anything bigger than , we just say the number, like a -dimensional space living in .    Using the Pivot Test for Span   Use the pivot test for span to give a geometric description of the span of the vectors.      Using , we get echelon form: There are pivots, and the vectors have components. So the span is a plane living in , which is all of !      To make the arithmetic easier, let's make the pivot. Using : Using and , we get echelon form: There is only pivot, and the vectors have components. So the span is a line living in .      Summary of Main Ideas    The dimension of a span is the number of vectors in a basis, which is the number of pivots.  The span lives wherever the vectors live. Count the components!  So pivots means an -dimensional space living in .       "
},
{
  "id": "video-subsec-pivots-describe-span",
  "level": "2",
  "url": "subsec-pivots-describe-span.html#video-subsec-pivots-describe-span",
  "type": "Figure",
  "number": "2.4.6",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-basis-and-geometry",
  "level": "2",
  "url": "subsec-pivots-describe-span.html#ex-basis-and-geometry",
  "type": "Example",
  "number": "2.4.7",
  "title": "Find a Basis, and Describe the Span.",
  "body": " Find a Basis, and Describe the Span   Find a basis for the span, and then give a geometric description of the span.     Step 1: Find the pivots  Put the vectors in the columns of a matrix, and get it into echelon form.   Using and : Using , we get echelon form:     Step 2: Write the basis  Which vectors are in the basis?  The pivots are in columns 1 and 2. So we go back to columns 1 and 2 of the original matrix, and a basis is     Step 3: Describe the span  What is the dimension, and where does the span live?  There are vectors in the basis, so the span is -dimensional. In other words, it is a plane. The original vectors all have three components, so they live in , and the span also lives in . So the span is a plane living in .   "
},
{
  "id": "thm-pivot-test-span",
  "level": "2",
  "url": "subsec-pivots-describe-span.html#thm-pivot-test-span",
  "type": "Theorem",
  "number": "2.4.8",
  "title": "Pivot Test for a Geometric Description of a Span.",
  "body": " Pivot Test for a Geometric Description of a Span  Suppose are vectors living in . To give a geometric description of , consider the matrix Get into echelon form to identify how many pivot columns there are. If there are pivots, then is an -dimensional space living in .  "
},
{
  "id": "ex-pivot-test-span",
  "level": "2",
  "url": "subsec-pivots-describe-span.html#ex-pivot-test-span",
  "type": "Example",
  "number": "2.4.9",
  "title": "Using the Pivot Test for Span.",
  "body": " Using the Pivot Test for Span   Use the pivot test for span to give a geometric description of the span of the vectors.      Using , we get echelon form: There are pivots, and the vectors have components. So the span is a plane living in , which is all of !      To make the arithmetic easier, let's make the pivot. Using : Using and , we get echelon form: There is only pivot, and the vectors have components. So the span is a line living in .   "
},
{
  "id": "subsec-what-basis-means",
  "level": "1",
  "url": "subsec-what-basis-means.html",
  "type": "Subsection",
  "number": "2.4.3",
  "title": "What Does a Basis Really Mean?",
  "body": " What Does a Basis Really Mean?  At this point, we know the definition of a basis and how to find it. But why do we care? Any vector in a subspace can be written uniquely as a linear combination of the basis vectors. We are essentially creating a coordinate system for the subspace!    Watch this first. The notes from the video are typed up below.      What is a Basis, Really?  Suppose is linearly independent, and therefore forms a basis for . Then every vector in can be written uniquely as a linear combination of the vectors in .   Let's put this another way: The span consists of all vectors in the form If you forget why, this is just the definition of span! Because is linearly independent, the weights are unique for any given . There is only one choice that works!    Why are the Weights Unique?   Checking this is pretty quick, so it's a really good exercise to try! Suppose we could write in two ways: Why do the weights have to be the same?    Subtract the second equation from the first: The vectors are linearly independent, so the only way to get is if all of the weights are zero. That means , all the way through . So , all the way through . They were the same weights all along!     The Standard Basis  The standard basis for consists of the vectors The vector has a in the th component and zeros everywhere else.   For example: The standard basis for is . The first vector lies along the -axis, and the second lies along the -axis. They are two vectors that are not on the same line, so they span all of . The standard basis for is . These go along the -axis, the -axis, and the -axis.   If you think of as having axes, you can think of each of these vectors as lying on a different axis.   Using the Standard Basis   The vector is in , which is the span of the standard basis vectors. Write it as a linear combination of the standard basis vectors. Is there more than one way to do it?    We need weights so that How do we get a in the first component? The second and third vectors have zero there, so the only thing that matters is the first vector. So . In the same way, and : The numbers are the only choice for . That's the uniqueness!    Those weights are just the coordinates you already know! If we pick a different basis for , then the same vector gets different weights, so it has different coordinates. You will try this in the homework.    Summary of Main Ideas    If a set of vectors is a basis, then every vector in the span is a linear combination of them in exactly one way.  So a basis works like a coordinate system, and the weights are the coordinates!  The standard basis is the simplest basis for .       "
},
{
  "id": "video-subsec-what-basis-means",
  "level": "2",
  "url": "subsec-what-basis-means.html#video-subsec-what-basis-means",
  "type": "Figure",
  "number": "2.4.10",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-unique-combination",
  "level": "2",
  "url": "subsec-what-basis-means.html#thm-unique-combination",
  "type": "Theorem",
  "number": "2.4.11",
  "title": "What is a Basis, Really?",
  "body": " What is a Basis, Really?  Suppose is linearly independent, and therefore forms a basis for . Then every vector in can be written uniquely as a linear combination of the vectors in .  "
},
{
  "id": "ex-why-unique",
  "level": "2",
  "url": "subsec-what-basis-means.html#ex-why-unique",
  "type": "Example",
  "number": "2.4.12",
  "title": "Why are the Weights Unique?",
  "body": " Why are the Weights Unique?   Checking this is pretty quick, so it's a really good exercise to try! Suppose we could write in two ways: Why do the weights have to be the same?    Subtract the second equation from the first: The vectors are linearly independent, so the only way to get is if all of the weights are zero. That means , all the way through . So , all the way through . They were the same weights all along!   "
},
{
  "id": "def-standard-basis",
  "level": "2",
  "url": "subsec-what-basis-means.html#def-standard-basis",
  "type": "Definition",
  "number": "2.4.13",
  "title": "The Standard Basis.",
  "body": " The Standard Basis  The standard basis for consists of the vectors The vector has a in the th component and zeros everywhere else.  "
},
{
  "id": "ex-standard-basis",
  "level": "2",
  "url": "subsec-what-basis-means.html#ex-standard-basis",
  "type": "Example",
  "number": "2.4.14",
  "title": "Using the Standard Basis.",
  "body": " Using the Standard Basis   The vector is in , which is the span of the standard basis vectors. Write it as a linear combination of the standard basis vectors. Is there more than one way to do it?    We need weights so that How do we get a in the first component? The second and third vectors have zero there, so the only thing that matters is the first vector. So . In the same way, and : The numbers are the only choice for . That's the uniqueness!   "
},
{
  "id": "practice-2-4",
  "level": "1",
  "url": "practice-2-4.html",
  "type": "Exercises",
  "number": "2.4.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Finding a Basis   Suppose is a subspace of so that     Find a basis for .  Put the vectors in the columns of a matrix, and get it into echelon form: Using : Using : Using , we get echelon form: The pivots are in columns 1, 2, and 4. Use the original columns!! Remember, row operations change the span, but they don't change where the pivot columns are.    Give a geometric description of .  There are vectors in the basis, and the vectors have components. So is a -dimensional space living in .        "
},
{
  "id": "prac-3-basis",
  "level": "2",
  "url": "practice-2-4.html#prac-3-basis",
  "type": "Exercise",
  "number": "2.4.4.1",
  "title": "Finding a Basis.",
  "body": " Finding a Basis   Suppose is a subspace of so that     Find a basis for .  Put the vectors in the columns of a matrix, and get it into echelon form: Using : Using : Using , we get echelon form: The pivots are in columns 1, 2, and 4. Use the original columns!! Remember, row operations change the span, but they don't change where the pivot columns are.    Give a geometric description of .  There are vectors in the basis, and the vectors have components. So is a -dimensional space living in .   "
},
{
  "id": "homework-2-4",
  "level": "1",
  "url": "homework-2-4.html",
  "type": "Exercises",
  "number": "2.4.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Basis and Dimension   Consider the subspace of      Find a basis for . That is, find a set of linearly independent vectors from the four vectors above that has the same span.  (Other answers are possible, but this is the one you get from the pivot columns.)    Identify the dimension of , based off of what you found in part (a). Then give a geometric description of in the form: is a (what) living in (where) .  The dimension is , so is a plane living in .     Is It a Basis?   Determine whether each set of vectors is a basis for . If it is not, explain what goes wrong.     Not a basis. The set is linearly dependent, and it does not span .     It is a basis for .     Not a basis. The set is linearly independent, but it does not span .     A New Coordinate System   Recall , , and . We know that forms a basis for .    Come up with a basis for that does not involve (try to find something simple).  Answers will vary. One example is , , .    Because is a basis, every vector in can be uniquely written as a linear combination of the vectors in . For example, Find so that  Show (using techniques you already know) that is a unique solution. Congrats, you just found a new coordinate system for ! The coordinates for the vector above are .  Answers will vary. For the example in part (a), .        "
},
{
  "id": "hw-3-basis",
  "level": "2",
  "url": "homework-2-4.html#hw-3-basis",
  "type": "Exercise",
  "number": "2.4.5.1",
  "title": "Basis and Dimension.",
  "body": " Basis and Dimension   Consider the subspace of      Find a basis for . That is, find a set of linearly independent vectors from the four vectors above that has the same span.  (Other answers are possible, but this is the one you get from the pivot columns.)    Identify the dimension of , based off of what you found in part (a). Then give a geometric description of in the form: is a (what) living in (where) .  The dimension is , so is a plane living in .   "
},
{
  "id": "hw-3-which-basis",
  "level": "2",
  "url": "homework-2-4.html#hw-3-which-basis",
  "type": "Exercise",
  "number": "2.4.5.2",
  "title": "Is It a Basis?",
  "body": " Is It a Basis?   Determine whether each set of vectors is a basis for . If it is not, explain what goes wrong.     Not a basis. The set is linearly dependent, and it does not span .     It is a basis for .     Not a basis. The set is linearly independent, but it does not span .   "
},
{
  "id": "hw-3-coordinates",
  "level": "2",
  "url": "homework-2-4.html#hw-3-coordinates",
  "type": "Exercise",
  "number": "2.4.5.3",
  "title": "A New Coordinate System.",
  "body": " A New Coordinate System   Recall , , and . We know that forms a basis for .    Come up with a basis for that does not involve (try to find something simple).  Answers will vary. One example is , , .    Because is a basis, every vector in can be uniquely written as a linear combination of the vectors in . For example, Find so that  Show (using techniques you already know) that is a unique solution. Congrats, you just found a new coordinate system for ! The coordinates for the vector above are .  Answers will vary. For the example in part (a), .   "
},
{
  "id": "subsec-matrix-vector-product",
  "level": "1",
  "url": "subsec-matrix-vector-product.html",
  "type": "Subsection",
  "number": "3.1.1",
  "title": "The Matrix-Vector Product",
  "body": " The Matrix-Vector Product  We learn how to multiply a matrix by a vector. At the moment, we don't give much motivation for the product. But when we get to the matrix equation, we will see why this is a useful way to define it!    Watch this first. The notes from the video are typed up below.     Video correction: At 4:56, the last component of the answer should be , not .   We start with something simpler, the dot product of two vectors.   Dot Product  The dot product (also called the inner product or scalar product ) of two vectors and is defined as    So we multiply the matching components together, and then add everything up. Notice that the answer is a number, not a vector!   Computing Dot Products   Compute each dot product.         This is the same idea. We are just using tuple notation:     We can start with , but then there is nothing to multiply the by! The dot product is not defined , because the vectors have different numbers of components.     . We can't simplify this any further. Does it remind you of the left side of a linear equation? This will be important soon!     Matrix-Vector Product  If is an matrix and is a vector in , then the th entry of is the dot product of the th row of with . So is a vector in .   That was a mouthful! It makes a lot more sense with an example.   Multiplying a Matrix by a Vector   Compute the product .    Step 1: Check the sizes  What are the sizes? Where will the answer live?  The matrix is , and the vector is in . There are three rows, so we do three dot products, and the answer will be a vector in .    Step 2: Compute  Take the dot product of each row with the vector.    There are three components, so it is a vector in , just like we expected!      Summary of Main Ideas    For a dot product, multiply the matching components and add them up. The vectors need the same number of components!  Each entry of is a row of dotted with .  If is , then has to be in , and is in .       "
},
{
  "id": "video-subsec-matrix-vector-product",
  "level": "2",
  "url": "subsec-matrix-vector-product.html#video-subsec-matrix-vector-product",
  "type": "Figure",
  "number": "3.1.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-dot-product",
  "level": "2",
  "url": "subsec-matrix-vector-product.html#def-dot-product",
  "type": "Definition",
  "number": "3.1.2",
  "title": "Dot Product.",
  "body": " Dot Product  The dot product (also called the inner product or scalar product ) of two vectors and is defined as   "
},
{
  "id": "ex-dot-product",
  "level": "2",
  "url": "subsec-matrix-vector-product.html#ex-dot-product",
  "type": "Example",
  "number": "3.1.3",
  "title": "Computing Dot Products.",
  "body": " Computing Dot Products   Compute each dot product.         This is the same idea. We are just using tuple notation:     We can start with , but then there is nothing to multiply the by! The dot product is not defined , because the vectors have different numbers of components.     . We can't simplify this any further. Does it remind you of the left side of a linear equation? This will be important soon!   "
},
{
  "id": "def-matrix-vector-product",
  "level": "2",
  "url": "subsec-matrix-vector-product.html#def-matrix-vector-product",
  "type": "Definition",
  "number": "3.1.4",
  "title": "Matrix-Vector Product.",
  "body": " Matrix-Vector Product  If is an matrix and is a vector in , then the th entry of is the dot product of the th row of with . So is a vector in .  "
},
{
  "id": "ex-matrix-vector-product",
  "level": "2",
  "url": "subsec-matrix-vector-product.html#ex-matrix-vector-product",
  "type": "Example",
  "number": "3.1.5",
  "title": "Multiplying a Matrix by a Vector.",
  "body": " Multiplying a Matrix by a Vector   Compute the product .    Step 1: Check the sizes  What are the sizes? Where will the answer live?  The matrix is , and the vector is in . There are three rows, so we do three dot products, and the answer will be a vector in .    Step 2: Compute  Take the dot product of each row with the vector.    There are three components, so it is a vector in , just like we expected!   "
},
{
  "id": "subsec-product-properties",
  "level": "1",
  "url": "subsec-product-properties.html",
  "type": "Subsection",
  "number": "3.1.2",
  "title": "More Practice and Properties of the Matrix-Vector Product",
  "body": " More Practice and Properties of the Matrix-Vector Product  We get some more practice with the matrix-vector product here. Try each example before you open the solution! Then we discuss some algebraic properties. Just like with the vector properties, you will probably use them automatically.    Watch this first. The notes from the video are typed up below.     Video correction: Around 1:20, the last component of the vector accidentally turns into a positive . It should stay . It's really easy to drop a minus sign, so go slowly!    A Matrix with 2 Rows and 4 Columns   Compute the product .    Step 1: Check the sizes  Is the product defined? If it is, where does the answer live?  The matrix is , and the vector is . The number of columns in the matrix lines up with the number of components in the vector, so it is defined! The matrix has two rows, so the answer will be a vector in .    Step 2: Compute  Take the dot product of each row with the vector.  The first component is The second component is So the product is , which is a vector in .     Two More Products   Compute each product, if you can.     Let's try it. The first component would be There's nothing there to multiply the by! The matrix is , and the vector is . The number of columns doesn't match the number of components, so the product is not defined .      The vector stays the same! Take a moment to convince yourself that this would happen with any other vector.     Identity Matrix  A square matrix with ones down the main diagonal and zeros everywhere else is called an identity matrix . The identity matrix is written . For example:    When you multiply a vector by an identity matrix, you get the same vector back:    Properties of the Matrix-Vector Product  Suppose is an matrix, and are -dimensional vectors, and is a scalar. Then:    Using the Properties   Simplify this really messy expression. Try to do it without computing two separate matrix-vector products!     Step 1: Factor out the matrix  What do the two terms have in common?  Both terms have the same matrix, so we can factor it out: This is properties 2 and 3!    Step 2: Simplify the vector  Combine everything inside the parentheses.       Step 3: Multiply  Now there is only one product to do.         Summary of Main Ideas    The number of columns in the matrix must match the number of components in the vector. If not, the product is not defined.  The identity matrix doesn't change the vector: .  You can distribute a matrix, and you can pull scalars out to the front.       "
},
{
  "id": "video-subsec-product-properties",
  "level": "2",
  "url": "subsec-product-properties.html#video-subsec-product-properties",
  "type": "Figure",
  "number": "3.1.6",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-product-practice-1",
  "level": "2",
  "url": "subsec-product-properties.html#ex-product-practice-1",
  "type": "Example",
  "number": "3.1.7",
  "title": "A Matrix with 2 Rows and 4 Columns.",
  "body": " A Matrix with 2 Rows and 4 Columns   Compute the product .    Step 1: Check the sizes  Is the product defined? If it is, where does the answer live?  The matrix is , and the vector is . The number of columns in the matrix lines up with the number of components in the vector, so it is defined! The matrix has two rows, so the answer will be a vector in .    Step 2: Compute  Take the dot product of each row with the vector.  The first component is The second component is So the product is , which is a vector in .   "
},
{
  "id": "ex-product-practice-2",
  "level": "2",
  "url": "subsec-product-properties.html#ex-product-practice-2",
  "type": "Example",
  "number": "3.1.8",
  "title": "Two More Products.",
  "body": " Two More Products   Compute each product, if you can.     Let's try it. The first component would be There's nothing there to multiply the by! The matrix is , and the vector is . The number of columns doesn't match the number of components, so the product is not defined .      The vector stays the same! Take a moment to convince yourself that this would happen with any other vector.   "
},
{
  "id": "def-identity-matrix",
  "level": "2",
  "url": "subsec-product-properties.html#def-identity-matrix",
  "type": "Definition",
  "number": "3.1.9",
  "title": "Identity Matrix.",
  "body": " Identity Matrix  A square matrix with ones down the main diagonal and zeros everywhere else is called an identity matrix . The identity matrix is written . For example:   "
},
{
  "id": "fact-product-properties",
  "level": "2",
  "url": "subsec-product-properties.html#fact-product-properties",
  "type": "Fact",
  "number": "3.1.10",
  "title": "Properties of the Matrix-Vector Product.",
  "body": " Properties of the Matrix-Vector Product  Suppose is an matrix, and are -dimensional vectors, and is a scalar. Then:  "
},
{
  "id": "ex-product-properties",
  "level": "2",
  "url": "subsec-product-properties.html#ex-product-properties",
  "type": "Example",
  "number": "3.1.11",
  "title": "Using the Properties.",
  "body": " Using the Properties   Simplify this really messy expression. Try to do it without computing two separate matrix-vector products!     Step 1: Factor out the matrix  What do the two terms have in common?  Both terms have the same matrix, so we can factor it out: This is properties 2 and 3!    Step 2: Simplify the vector  Combine everything inside the parentheses.       Step 3: Multiply  Now there is only one product to do.      "
},
{
  "id": "subsec-matrix-equation",
  "level": "1",
  "url": "subsec-matrix-equation.html",
  "type": "Subsection",
  "number": "3.1.3",
  "title": "The Matrix Equation",
  "body": " The Matrix Equation  Now we see why the matrix-vector product is useful! We can easily convert a linear system into a matrix equation . In this class, this might be the way that we represent systems the most.    Watch this first. The notes from the video are typed up below.     Let's start by summarizing some things we already know. Here is a linear system: We've already seen two other ways to represent it: As an augmented matrix : As a vector equation :   Let's look at the left side of the vector equation. If we combine the vectors, we get The first component is the left side of the first equation, and the second component is the left side of the second equation. The key idea is that we can rewrite this as a matrix-vector product!   Rewriting It as a Product   The first component is . Can you think of a dot product of two vectors that gives you this? What about the second component, ? Use these to fill in the matrix:     The first component is , so the first row is . The second component is , so the second row is . We already know this equals the right side of the vector equation, so This is the matrix equation . Look at the matrix. It's just the coefficient matrix of the linear system!    We can do the same thing with any linear system.   Matrix Equation  The linear system is represented by the matrix equation  , where: is the coefficient matrix, is the vector of variables, is the vector of constants,   Since the vector equation and the matrix equation are the same thing, this gives us a second way to think about a matrix-vector product:   The Product is a Linear Combination of the Columns  If the columns of are , then That is, is a linear combination of the columns of , where the weights are the components of .   For example, here is the same product from before, done with the columns: We get the same answer as we did with dot products! Use whichever way works for you when you compute. But this second way is going to be really important for understanding what means.   Writing a Matrix Equation   Write this linear system as a matrix equation and as a vector equation. I highly encourage you to try this on your own first!     Write the matrix equation.  Put the coefficients in the first column and the coefficients in the second column:     Write the vector equation.  Take a linear combination of the columns of the coefficient matrix:     Compare these two. We want to get good at going back and forth between matrix equations and vector equations!    Summary of Main Ideas    A linear system, an augmented matrix, a vector equation, and a matrix equation are four ways of saying the same thing. They all have the same solutions!  In , the matrix is the coefficient matrix.  The product is a linear combination of the columns of , and the weights are the components of .       "
},
{
  "id": "video-subsec-matrix-equation",
  "level": "2",
  "url": "subsec-matrix-equation.html#video-subsec-matrix-equation",
  "type": "Figure",
  "number": "3.1.12",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-rewrite-as-product",
  "level": "2",
  "url": "subsec-matrix-equation.html#ex-rewrite-as-product",
  "type": "Example",
  "number": "3.1.13",
  "title": "Rewriting It as a Product.",
  "body": " Rewriting It as a Product   The first component is . Can you think of a dot product of two vectors that gives you this? What about the second component, ? Use these to fill in the matrix:     The first component is , so the first row is . The second component is , so the second row is . We already know this equals the right side of the vector equation, so This is the matrix equation . Look at the matrix. It's just the coefficient matrix of the linear system!   "
},
{
  "id": "def-matrix-equation",
  "level": "2",
  "url": "subsec-matrix-equation.html#def-matrix-equation",
  "type": "Definition",
  "number": "3.1.14",
  "title": "Matrix Equation.",
  "body": " Matrix Equation  The linear system is represented by the matrix equation  , where: is the coefficient matrix, is the vector of variables, is the vector of constants,  "
},
{
  "id": "fact-product-columns",
  "level": "2",
  "url": "subsec-matrix-equation.html#fact-product-columns",
  "type": "Fact",
  "number": "3.1.15",
  "title": "The Product is a Linear Combination of the Columns.",
  "body": " The Product is a Linear Combination of the Columns  If the columns of are , then That is, is a linear combination of the columns of , where the weights are the components of .  "
},
{
  "id": "ex-matrix-equation",
  "level": "2",
  "url": "subsec-matrix-equation.html#ex-matrix-equation",
  "type": "Example",
  "number": "3.1.16",
  "title": "Writing a Matrix Equation.",
  "body": " Writing a Matrix Equation   Write this linear system as a matrix equation and as a vector equation. I highly encourage you to try this on your own first!     Write the matrix equation.  Put the coefficients in the first column and the coefficients in the second column:     Write the vector equation.  Take a linear combination of the columns of the coefficient matrix:    "
},
{
  "id": "practice-3-1",
  "level": "1",
  "url": "practice-3-1.html",
  "type": "Exercises",
  "number": "3.1.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    The Same Product, Two Ways   Compute in two ways.    Use dot products.  The matrix is and the vector is , so it is defined, and the answer is in :     Write it as a linear combination of the columns.  The weights come from the vector:      Vector Equation and Matrix Equation   Consider the linear system Write the corresponding vector equation and matrix equation.    The vector equation is The matrix equation is         "
},
{
  "id": "prac-3-product",
  "level": "2",
  "url": "practice-3-1.html#prac-3-product",
  "type": "Exercise",
  "number": "3.1.4.1",
  "title": "The Same Product, Two Ways.",
  "body": " The Same Product, Two Ways   Compute in two ways.    Use dot products.  The matrix is and the vector is , so it is defined, and the answer is in :     Write it as a linear combination of the columns.  The weights come from the vector:    "
},
{
  "id": "prac-3-equations",
  "level": "2",
  "url": "practice-3-1.html#prac-3-equations",
  "type": "Exercise",
  "number": "3.1.4.2",
  "title": "Vector Equation and Matrix Equation.",
  "body": " Vector Equation and Matrix Equation   Consider the linear system Write the corresponding vector equation and matrix equation.    The vector equation is The matrix equation is    "
},
{
  "id": "homework-3-1",
  "level": "1",
  "url": "homework-3-1.html",
  "type": "Exercises",
  "number": "3.1.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Matrix-Vector Products   Compute each product in two ways: with dot products, and as a linear combination of the columns. If the product is not defined, explain why.         Not defined. The matrix has columns, but the vector has components.     Vector Equation and Matrix Equation   Write the linear system first as a vector equation, and then as a matrix equation.    and    Solving a Matrix Equation   Let and . Write the augmented matrix for the linear system that corresponds to the matrix equation . Then solve the system, and write the solution as a vector.      A Matrix and a Famous Sequence   In this question, is the following matrix: Define and .    Confirm that .  and    Compute . That is, compute .     Compute , using your previous answer.     Compute .     Write out the first 7 terms of the Fibonacci sequence (starting with and ). You can look up how the Fibonacci sequence works online first if you are unsure. Do you see how this sequence is related to the vectors above? We will see this matrix much later in the course. We will learn some theory about matrices to allow us to solve for a closed form expression for the Fibonacci sequence!  . The components of are and .        "
},
{
  "id": "hw-3-product",
  "level": "2",
  "url": "homework-3-1.html#hw-3-product",
  "type": "Exercise",
  "number": "3.1.5.1",
  "title": "Matrix-Vector Products.",
  "body": " Matrix-Vector Products   Compute each product in two ways: with dot products, and as a linear combination of the columns. If the product is not defined, explain why.         Not defined. The matrix has columns, but the vector has components.   "
},
{
  "id": "hw-3-equations",
  "level": "2",
  "url": "homework-3-1.html#hw-3-equations",
  "type": "Exercise",
  "number": "3.1.5.2",
  "title": "Vector Equation and Matrix Equation.",
  "body": " Vector Equation and Matrix Equation   Write the linear system first as a vector equation, and then as a matrix equation.    and  "
},
{
  "id": "hw-3-solve",
  "level": "2",
  "url": "homework-3-1.html#hw-3-solve",
  "type": "Exercise",
  "number": "3.1.5.3",
  "title": "Solving a Matrix Equation.",
  "body": " Solving a Matrix Equation   Let and . Write the augmented matrix for the linear system that corresponds to the matrix equation . Then solve the system, and write the solution as a vector.    "
},
{
  "id": "hw-3-fibonacci",
  "level": "2",
  "url": "homework-3-1.html#hw-3-fibonacci",
  "type": "Exercise",
  "number": "3.1.5.4",
  "title": "A Matrix and a Famous Sequence.",
  "body": " A Matrix and a Famous Sequence   In this question, is the following matrix: Define and .    Confirm that .  and    Compute . That is, compute .     Compute , using your previous answer.     Compute .     Write out the first 7 terms of the Fibonacci sequence (starting with and ). You can look up how the Fibonacci sequence works online first if you are unsure. Do you see how this sequence is related to the vectors above? We will see this matrix much later in the course. We will learn some theory about matrices to allow us to solve for a closed form expression for the Fibonacci sequence!  . The components of are and .   "
},
{
  "id": "subsec-butterflies",
  "level": "1",
  "url": "subsec-butterflies.html",
  "type": "Subsection",
  "number": "3.2.1",
  "title": "A Linear Population Model",
  "body": " A Linear Population Model  We see a fun application of the matrix-vector product! In this example, there are two sub-populations (caterpillars and butterflies) that change every month. After this, we will learn a more systematic way of setting these up.    Watch this first. The notes from the video are typed up below.      Caterpillars and Butterflies   In the Amazon rainforest, each month: of caterpillars survive and mature into butterflies. Each butterfly lays eggs that hatch and become caterpillars. of butterflies survive (and stay butterflies). Caterpillars do not lay eggs. Suppose we start with caterpillars and butterflies.    Step 1: Caterpillars after one month  Write an equation for , the number of caterpillars after 1 month. How many come from the previous caterpillars? How many come from the previous butterflies?   From caterpillars: none! Caterpillars do not lay eggs. They either die or become butterflies.  From butterflies: each one lays eggs that become caterpillars, so we get .  So .    Step 2: Butterflies after one month  Write an equation for , the number of butterflies after 1 month.   From caterpillars:  of them become butterflies, so we get .  From butterflies:  of them survive and stay butterflies, so we get .  So .    Step 3: Write the matrix equation  Find the matrix equation that corresponds to your linear system.  This is a good review! We have , where is the coefficient matrix:     Step 4: One month later  Initially, there are caterpillars and butterflies. Find the number of each one month later.  Plug in and : One month later, there are caterpillars and butterflies . That's a lot of caterpillars!!    Step 5: Two months later  Suppose the trend continues. How many caterpillars and butterflies are there after two months?  The matrix stays the same. All that changes is what we start with, which is now the number of each after one month: After two months, there are caterpillars and butterflies .    What's nice about this model is that the matrix stays the same the entire time! We just keep multiplying by , using the vector from the month before. If we did it again with the two-month vector, we would find out what happens after three months, and so on.    Summary of Main Ideas    To find each new amount, ask how many come from each of the previous groups.  These equations are linear, so we can write them as .  To go forward one more month, multiply the newest vector by the same matrix .       "
},
{
  "id": "video-subsec-butterflies",
  "level": "2",
  "url": "subsec-butterflies.html#video-subsec-butterflies",
  "type": "Figure",
  "number": "3.2.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-butterflies",
  "level": "2",
  "url": "subsec-butterflies.html#ex-butterflies",
  "type": "Example",
  "number": "3.2.2",
  "title": "Caterpillars and Butterflies.",
  "body": " Caterpillars and Butterflies   In the Amazon rainforest, each month: of caterpillars survive and mature into butterflies. Each butterfly lays eggs that hatch and become caterpillars. of butterflies survive (and stay butterflies). Caterpillars do not lay eggs. Suppose we start with caterpillars and butterflies.    Step 1: Caterpillars after one month  Write an equation for , the number of caterpillars after 1 month. How many come from the previous caterpillars? How many come from the previous butterflies?   From caterpillars: none! Caterpillars do not lay eggs. They either die or become butterflies.  From butterflies: each one lays eggs that become caterpillars, so we get .  So .    Step 2: Butterflies after one month  Write an equation for , the number of butterflies after 1 month.   From caterpillars:  of them become butterflies, so we get .  From butterflies:  of them survive and stay butterflies, so we get .  So .    Step 3: Write the matrix equation  Find the matrix equation that corresponds to your linear system.  This is a good review! We have , where is the coefficient matrix:     Step 4: One month later  Initially, there are caterpillars and butterflies. Find the number of each one month later.  Plug in and : One month later, there are caterpillars and butterflies . That's a lot of caterpillars!!    Step 5: Two months later  Suppose the trend continues. How many caterpillars and butterflies are there after two months?  The matrix stays the same. All that changes is what we start with, which is now the number of each after one month: After two months, there are caterpillars and butterflies .   "
},
{
  "id": "subsec-difference-equations",
  "level": "1",
  "url": "subsec-difference-equations.html",
  "type": "Subsection",
  "number": "3.2.2",
  "title": "Linear Difference Equations",
  "body": " Linear Difference Equations  A dynamical system is a system that is changing over time. When we measure it at fixed intervals and the system is linear, we can model it with a transition matrix . We take a second look at the caterpillars and butterflies to see how this works in general.    Watch this first. The notes from the video are typed up below.     Let's rewrite what we did for the caterpillars (C) and butterflies (B). This time, we call the starting vector , and we call the vector after one month :    What does each entry of the matrix mean?  Let's label the columns and the rows with C and B, in the same order as the vectors: The column tells you where they came from , and the row tells you what they turned into :  Column C, row C is : no caterpillars turn into caterpillars.  Column C, row B is : of caterpillars turn into butterflies.  Column B, row C is : each butterfly gives us new caterpillars.  Column B, row B is : of butterflies stay butterflies.  Each entry gets multiplied by the previous amount. We call this matrix a population transition matrix , and it will basically always work the same way!   In many fields, such as ecology, economics, and engineering, we need to model a dynamic system that changes over time. Here is the vocabulary for what we've been doing. It makes much more sense in context, so keep the caterpillars and butterflies in mind as you read it!   Modelling a Linear Dynamical System  The initial state of the system is described by the vector . Features of the system are measured at fixed time intervals, which gives a sequence of vectors The entries in tell us about the system at the th time measurement. Given , we can determine what happens at the next time interval with the linear difference equation  Here is the population transition matrix .   For the caterpillars and butterflies, the difference equation is So gives us one month, gives us two months, and we can keep on going!    Summary of Main Ideas    is where we start, and is the state of the system after time intervals.  The linear difference equation takes us forward one step at a time.  In the population transition matrix, the column is where they came from , and the row is what they turned into .       "
},
{
  "id": "video-subsec-difference-equations",
  "level": "2",
  "url": "subsec-difference-equations.html#video-subsec-difference-equations",
  "type": "Figure",
  "number": "3.2.3",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "subsec-difference-equations-5-2",
  "level": "2",
  "url": "subsec-difference-equations.html#subsec-difference-equations-5-2",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "population transition matrix "
},
{
  "id": "def-linear-difference-equation",
  "level": "2",
  "url": "subsec-difference-equations.html#def-linear-difference-equation",
  "type": "Definition",
  "number": "3.2.4",
  "title": "Modelling a Linear Dynamical System.",
  "body": " Modelling a Linear Dynamical System  The initial state of the system is described by the vector . Features of the system are measured at fixed time intervals, which gives a sequence of vectors The entries in tell us about the system at the th time measurement. Given , we can determine what happens at the next time interval with the linear difference equation  Here is the population transition matrix .  "
},
{
  "id": "subsec-transition-matrix",
  "level": "1",
  "url": "subsec-transition-matrix.html",
  "type": "Subsection",
  "number": "3.2.3",
  "title": "Setting Up a Population Transition Matrix",
  "body": " Setting Up a Population Transition Matrix  We now have a systematic way of setting up the population transition matrix. This time, we go directly into building the matrix, using an example with the spread of disease called the SIR model.    Watch this first. The notes from the video are typed up below.     Video correction: At 1:23, the entry should be the proportion that moves from state  to state .    The SIR Model   During an epidemic, the population is classified as S usceptible, I nfected, or R ecovered. For a particular strain of the flu, it is found that over each one-week period: of the susceptible population becomes infected with the flu, and the rest remain susceptible. of the infected population recovers, and the rest remain infected. of the recovered population becomes susceptible, and the rest remain recovered.     Step 1: Label the matrix  Pick an order for the states, and label the columns and rows.  Let's use S, then I, then R. The rows need to be in the same order as the columns: The entry in column and row , which is , is the proportion of the population that moves from state  to state over one time period.    Step 2: Fill in the S column  What happens to the susceptible population?  Look at the first bullet point.  S to S: the rest remain susceptible, which is . We write .  S to I: becomes infected. We write .  S to R: none of them recover the next week, so we write .      Step 3: Fill in the I column  What happens to the infected population?  Look at the second bullet point.  I to S: nobody becomes susceptible right after being infected, so we write .  I to I: the rest remain infected, which is . We write .  I to R: recovers. We write .      Step 4: Fill in the R column  Try the last column on your own! What happens to the recovered population?   becomes susceptible, none become infected, and the rest ( ) remain recovered. So the full matrix is       A Quick Way to Check Your Matrix  In this example, each column adds up to . That's because everyone in each group has to go somewhere , and nobody new shows up. If your column doesn't add up to , check it again!  But be careful. This does not work when there are births or deaths, like with the caterpillars and butterflies.    The Flu on Campus   A college campus houses students. After Thanksgiving break, one student returns to campus infected with the flu. At this time, everyone else on campus is considered susceptible to the flu. Use the matrix from the last example.    Find an initial vector for the student population.  Use the same order as the matrix: S, then I, then R.     Use a difference equation to determine how many students are infected with the flu week after their return from break.   The infected population is the second component, . So about students are infected after one week.    Use a computer algebra system (like Wolfram Alpha) to determine how many students are infected weeks after break.  The matrix stays the same, and now we use : About students are infected two weeks after break.      Summary of Main Ideas    Pick an order for the groups. Use the same order for the columns, the rows, and the vectors.  Fill in one column at a time. The column is where they start, and the rows are where they go.  Watch for the word rest ! You usually have to figure out that number yourself.  Then use , , and so on.       "
},
{
  "id": "video-subsec-transition-matrix",
  "level": "2",
  "url": "subsec-transition-matrix.html#video-subsec-transition-matrix",
  "type": "Figure",
  "number": "3.2.5",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-sir",
  "level": "2",
  "url": "subsec-transition-matrix.html#ex-sir",
  "type": "Example",
  "number": "3.2.6",
  "title": "The SIR Model.",
  "body": " The SIR Model   During an epidemic, the population is classified as S usceptible, I nfected, or R ecovered. For a particular strain of the flu, it is found that over each one-week period: of the susceptible population becomes infected with the flu, and the rest remain susceptible. of the infected population recovers, and the rest remain infected. of the recovered population becomes susceptible, and the rest remain recovered.     Step 1: Label the matrix  Pick an order for the states, and label the columns and rows.  Let's use S, then I, then R. The rows need to be in the same order as the columns: The entry in column and row , which is , is the proportion of the population that moves from state  to state over one time period.    Step 2: Fill in the S column  What happens to the susceptible population?  Look at the first bullet point.  S to S: the rest remain susceptible, which is . We write .  S to I: becomes infected. We write .  S to R: none of them recover the next week, so we write .      Step 3: Fill in the I column  What happens to the infected population?  Look at the second bullet point.  I to S: nobody becomes susceptible right after being infected, so we write .  I to I: the rest remain infected, which is . We write .  I to R: recovers. We write .      Step 4: Fill in the R column  Try the last column on your own! What happens to the recovered population?   becomes susceptible, none become infected, and the rest ( ) remain recovered. So the full matrix is     "
},
{
  "id": "rem-columns-add-to-one",
  "level": "2",
  "url": "subsec-transition-matrix.html#rem-columns-add-to-one",
  "type": "Remark",
  "number": "3.2.7",
  "title": "A Quick Way to Check Your Matrix.",
  "body": " A Quick Way to Check Your Matrix  In this example, each column adds up to . That's because everyone in each group has to go somewhere , and nobody new shows up. If your column doesn't add up to , check it again!  But be careful. This does not work when there are births or deaths, like with the caterpillars and butterflies.  "
},
{
  "id": "ex-sir-campus",
  "level": "2",
  "url": "subsec-transition-matrix.html#ex-sir-campus",
  "type": "Example",
  "number": "3.2.8",
  "title": "The Flu on Campus.",
  "body": " The Flu on Campus   A college campus houses students. After Thanksgiving break, one student returns to campus infected with the flu. At this time, everyone else on campus is considered susceptible to the flu. Use the matrix from the last example.    Find an initial vector for the student population.  Use the same order as the matrix: S, then I, then R.     Use a difference equation to determine how many students are infected with the flu week after their return from break.   The infected population is the second component, . So about students are infected after one week.    Use a computer algebra system (like Wolfram Alpha) to determine how many students are infected weeks after break.  The matrix stays the same, and now we use : About students are infected two weeks after break.   "
},
{
  "id": "practice-3-2",
  "level": "1",
  "url": "practice-3-2.html",
  "type": "Exercises",
  "number": "3.2.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    A Population Model at the Gym   A group of physical fitness devotees works out every day. Of the people who work out strenuously (S) on a given day, will work out strenuously the next day, and will work out moderately. Of those who work out moderately (M), will work out strenuously the next day, and will work out lightly. Of those who work out lightly (L), will work out strenuously the next day, will work out moderately, and the rest will work out lightly again.     Set up a matrix that describes how the gym's population transitions with time.  Use the order S, M, L. Fill in one column at a time. For the L column, the rest is .  Each column adds up to , which is a good sign!    Suppose that on Monday, gym-goers work out strenuously, moderately, and lightly. How many people are in each workout level on Tuesday?  Use the same order for the vector: On Tuesday, people work out strenuously, moderately, and lightly.        "
},
{
  "id": "prac-3-gym",
  "level": "2",
  "url": "practice-3-2.html#prac-3-gym",
  "type": "Exercise",
  "number": "3.2.4.1",
  "title": "A Population Model at the Gym.",
  "body": " A Population Model at the Gym   A group of physical fitness devotees works out every day. Of the people who work out strenuously (S) on a given day, will work out strenuously the next day, and will work out moderately. Of those who work out moderately (M), will work out strenuously the next day, and will work out lightly. Of those who work out lightly (L), will work out strenuously the next day, will work out moderately, and the rest will work out lightly again.     Set up a matrix that describes how the gym's population transitions with time.  Use the order S, M, L. Fill in one column at a time. For the L column, the rest is .  Each column adds up to , which is a good sign!    Suppose that on Monday, gym-goers work out strenuously, moderately, and lightly. How many people are in each workout level on Tuesday?  Use the same order for the vector: On Tuesday, people work out strenuously, moderately, and lightly.   "
},
{
  "id": "homework-3-2",
  "level": "1",
  "url": "homework-3-2.html",
  "type": "Exercises",
  "number": "3.2.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Population Models: Set Up Only   For each part, you only need to set it up. Do not solve anything!     Reading a matrix. The matrix below describes how the weather changes from one day to the next, where each day is either Sunny (S) or Rainy (R). In words, what does the tell you?  If it is rainy one day, there is a chance that it is sunny the next day.    Bikes. A bike share has stations at the Library (L), the Gym (G), and Downtown (D). Each day, of the bikes at the Library, stay, end up at the Gym, and end up Downtown. Of the bikes at the Gym, stay, and end up at the Library. Of the bikes Downtown, stay, and end up at the Library. Today, there are bikes at the Library, at the Gym, and Downtown. Find the population transition matrix and the initial vector , using the order L, G, D.  and    Rabbits. Each month, of young rabbits (Y) survive and become adults (A). Each adult has babies, and of adults survive. Young rabbits do not have babies. Find the population transition matrix, using the order Y, A.      Population Models: Set Up and Solve   Every day, students on a meal plan eat lunch at either the North (N) or South (S) dining hall. Of the students who eat at North, eat at North again the next day, and switch to South. Of the students who eat at South, eat at South again the next day, and switch to North.    Set up the population transition matrix . Label the rows and columns in the order N, S.     On Monday, students eat at each dining hall. Find the initial vector .     How many students eat at each dining hall on Tuesday?  at North and at South    How many students eat at each dining hall on Wednesday?  at North and at South        "
},
{
  "id": "hw-3-setup",
  "level": "2",
  "url": "homework-3-2.html#hw-3-setup",
  "type": "Exercise",
  "number": "3.2.5.1",
  "title": "Population Models: Set Up Only.",
  "body": " Population Models: Set Up Only   For each part, you only need to set it up. Do not solve anything!     Reading a matrix. The matrix below describes how the weather changes from one day to the next, where each day is either Sunny (S) or Rainy (R). In words, what does the tell you?  If it is rainy one day, there is a chance that it is sunny the next day.    Bikes. A bike share has stations at the Library (L), the Gym (G), and Downtown (D). Each day, of the bikes at the Library, stay, end up at the Gym, and end up Downtown. Of the bikes at the Gym, stay, and end up at the Library. Of the bikes Downtown, stay, and end up at the Library. Today, there are bikes at the Library, at the Gym, and Downtown. Find the population transition matrix and the initial vector , using the order L, G, D.  and    Rabbits. Each month, of young rabbits (Y) survive and become adults (A). Each adult has babies, and of adults survive. Young rabbits do not have babies. Find the population transition matrix, using the order Y, A.    "
},
{
  "id": "hw-3-dining",
  "level": "2",
  "url": "homework-3-2.html#hw-3-dining",
  "type": "Exercise",
  "number": "3.2.5.2",
  "title": "Population Models: Set Up and Solve.",
  "body": " Population Models: Set Up and Solve   Every day, students on a meal plan eat lunch at either the North (N) or South (S) dining hall. Of the students who eat at North, eat at North again the next day, and switch to South. Of the students who eat at South, eat at South again the next day, and switch to North.    Set up the population transition matrix . Label the rows and columns in the order N, S.     On Monday, students eat at each dining hall. Find the initial vector .     How many students eat at each dining hall on Tuesday?  at North and at South    How many students eat at each dining hall on Wednesday?  at North and at South   "
},
{
  "id": "subsec-column-space",
  "level": "1",
  "url": "subsec-column-space.html",
  "type": "Subsection",
  "number": "3.3.1",
  "title": "The Column Space",
  "body": " The Column Space  In this video, we're really just piecing together different things we learned and giving them names. The main takeaway is that we can relate the column space of to whether the system is consistent or inconsistent!    Watch this first. The notes from the video are typed up below.      Is There a Solution?   Let and . Is there an such that ?    Step 1: Write the augmented matrix  Write the corresponding augmented matrix. Try it before you look!  Put in the coefficient part and on the right side of the bar. The vector has components : We're lucky that this is already in echelon form!    Step 2: Answer the question  Is the system consistent?  Yes! There is no row that is all zeros before the bar with a nonzero number after it. So the answer to the question is yes , there is such an . (Actually, there are infinitely many, because is a free variable.)    Step 3 (optional): Find a solution  We already answered the question. But what if we want to see one?  The second row says , so . The first row says , so . If we choose , we get . Let's check it:     Now let's think bigger. What does the set of all vectors in the form look like? Let be the columns of . We learned that So is always a linear combination of the columns. If we let vary, we get every linear combination of the columns, which is the span of the columns! We have a name for this.   Column Space  The span of the columns of is called the column space of . We write it as . It is also the set of all vectors in the form .   Let's relate this to the example. We asked if there is an such that . This is the same as asking if is in the column space of ! We found that the answer is yes, so    The Column Space and Consistent Systems  These all say the same thing: is consistent (it has a solution ). is in the column space of . is a linear combination of the columns of .   There's a lot to piece together here. Convincing yourself why these are all the same is a really good exercise!  How do we find a basis for the column space? We already know how! It's a span, so we use the columns of corresponding to pivot columns. (Make sure to use columns from the original matrix!)    Summary of Main Ideas    The column space of is the span of the columns of . It is all of the vectors that you can get from .  is consistent exactly when is in .  The pivot columns of the original matrix form a basis for .       "
},
{
  "id": "video-subsec-column-space",
  "level": "2",
  "url": "subsec-column-space.html#video-subsec-column-space",
  "type": "Figure",
  "number": "3.3.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-column-space-motivation",
  "level": "2",
  "url": "subsec-column-space.html#ex-column-space-motivation",
  "type": "Example",
  "number": "3.3.2",
  "title": "Is There a Solution?",
  "body": " Is There a Solution?   Let and . Is there an such that ?    Step 1: Write the augmented matrix  Write the corresponding augmented matrix. Try it before you look!  Put in the coefficient part and on the right side of the bar. The vector has components : We're lucky that this is already in echelon form!    Step 2: Answer the question  Is the system consistent?  Yes! There is no row that is all zeros before the bar with a nonzero number after it. So the answer to the question is yes , there is such an . (Actually, there are infinitely many, because is a free variable.)    Step 3 (optional): Find a solution  We already answered the question. But what if we want to see one?  The second row says , so . The first row says , so . If we choose , we get . Let's check it:    "
},
{
  "id": "def-column-space",
  "level": "2",
  "url": "subsec-column-space.html#def-column-space",
  "type": "Definition",
  "number": "3.3.3",
  "title": "Column Space.",
  "body": " Column Space  The span of the columns of is called the column space of . We write it as . It is also the set of all vectors in the form .  "
},
{
  "id": "fact-column-space-consistent",
  "level": "2",
  "url": "subsec-column-space.html#fact-column-space-consistent",
  "type": "Fact",
  "number": "3.3.4",
  "title": "The Column Space and Consistent Systems.",
  "body": " The Column Space and Consistent Systems  These all say the same thing: is consistent (it has a solution ). is in the column space of . is a linear combination of the columns of .  "
},
{
  "id": "subsec-rank",
  "level": "1",
  "url": "subsec-rank.html",
  "type": "Subsection",
  "number": "3.3.2",
  "title": "Rank of a Matrix",
  "body": " Rank of a Matrix  The rank of is simply the dimension of the column space of . In other words, it is how many linearly independent columns has, which is the number of pivots! In a lot of the homework questions, we relate the rank of a matrix to the solutions of .    Watch this first. The notes from the video are typed up below.     Let's go back to the matrix from the last page, . Its column space is . What does this span look like? Are any of these vectors redundant?   How Big is the Column Space?   What is the dimension of the column space of ?    Remember how we find a basis. The matrix is already in echelon form, with pivots and : The third column is pivot-free, so it is redundant. The first two columns form a basis, so the dimension is .     Rank  The rank of a matrix is the dimension of the column space of .   So the rank of the matrix above is . There are also pivots. Is that a coincidence? No! The number of pivots tells us how many vectors are in the basis. So the rank is the number of pivots , once we get the matrix into echelon form.   What space does everything live in?  Before the next theorem, let's think about sizes. Suppose is an matrix, so it has rows and columns. In the equation :  has one component for each column , so lives in .  has one component for each row , so lives in .     In linear algebra, you see a lot of these long lists of equivalent statements. They can be difficult to process the first time you see them. But they are equivalent because they're all saying the same thing in different notation!   Always Consistent  Suppose is an matrix. The following are equivalent : The columns of span . The rank of is equal to . Each in is in the column space of (it is a linear combination of the columns of ). For each in , the matrix equation is consistent. has a pivot position in every row.    Why Do These All Say the Same Thing?   Try to think through each one on your own before you look!    Why are statements 1 and 2 the same?  If the columns span , then the column space is  , which has dimension . So the rank is .  Going the other way, if the rank is , then the column space is -dimensional. It also lives in . An -dimensional space living in has to be all of !    Why are statements 1, 3, and 4 the same?  The columns span when every in is in the column space. And is in the column space exactly when has a solution. So this just says that every gives us a consistent system.    Why are statements 2 and 5 the same?  The rank is the number of pivots, so rank means there are pivots. There are rows, and each row can have at most one pivot. So there has to be a pivot in every row.      Summary of Main Ideas    The rank of a matrix is the dimension of the column space, which is the number of pivots.  If has rows and rank , then the columns span all of , and is always consistent.  If the rank is less than the number of rows, then is inconsistent for some .       "
},
{
  "id": "video-subsec-rank",
  "level": "2",
  "url": "subsec-rank.html#video-subsec-rank",
  "type": "Figure",
  "number": "3.3.5",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-dimension-column-space",
  "level": "2",
  "url": "subsec-rank.html#ex-dimension-column-space",
  "type": "Example",
  "number": "3.3.6",
  "title": "How Big is the Column Space?",
  "body": " How Big is the Column Space?   What is the dimension of the column space of ?    Remember how we find a basis. The matrix is already in echelon form, with pivots and : The third column is pivot-free, so it is redundant. The first two columns form a basis, so the dimension is .   "
},
{
  "id": "def-rank",
  "level": "2",
  "url": "subsec-rank.html#def-rank",
  "type": "Definition",
  "number": "3.3.7",
  "title": "Rank.",
  "body": " Rank  The rank of a matrix is the dimension of the column space of .  "
},
{
  "id": "thm-rank-m",
  "level": "2",
  "url": "subsec-rank.html#thm-rank-m",
  "type": "Theorem",
  "number": "3.3.8",
  "title": "Always Consistent.",
  "body": " Always Consistent  Suppose is an matrix. The following are equivalent : The columns of span . The rank of is equal to . Each in is in the column space of (it is a linear combination of the columns of ). For each in , the matrix equation is consistent. has a pivot position in every row.  "
},
{
  "id": "ex-why-rank-equivalent",
  "level": "2",
  "url": "subsec-rank.html#ex-why-rank-equivalent",
  "type": "Example",
  "number": "3.3.9",
  "title": "Why Do These All Say the Same Thing?",
  "body": " Why Do These All Say the Same Thing?   Try to think through each one on your own before you look!    Why are statements 1 and 2 the same?  If the columns span , then the column space is  , which has dimension . So the rank is .  Going the other way, if the rank is , then the column space is -dimensional. It also lives in . An -dimensional space living in has to be all of !    Why are statements 1, 3, and 4 the same?  The columns span when every in is in the column space. And is in the column space exactly when has a solution. So this just says that every gives us a consistent system.    Why are statements 2 and 5 the same?  The rank is the number of pivots, so rank means there are pivots. There are rows, and each row can have at most one pivot. So there has to be a pivot in every row.   "
},
{
  "id": "practice-3-3",
  "level": "1",
  "url": "practice-3-3.html",
  "type": "Exercises",
  "number": "3.3.3",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    When is It Consistent?   Let and . Describe all for which has a solution.    We leave and as letters. The augmented matrix is Using : The last row is all zeros before the bar. So the system is consistent only when . For example, works, but does not!  Here is another way to see it. The product is a linear combination of the columns, and both columns are on the same line. So has to be on that line too, which means it is a multiple of .     A Pivot in Every Column   Suppose is a matrix with a pivot in every column. Fix any vector in . What can we conclude about the solutions to ? There are multiple explanations! We will say more about this in the next section.    Explain it with the augmented matrix.  After row operations, the augmented matrix looks like this, where each boxed star is a pivot, and the other stars can be any number: There is no row that is all zeros before the bar, so the system is always consistent . There is a pivot in every column before the bar, so there are no free variables, and the solution is unique .    Explain it with a basis.  Let be the columns of . There is a pivot in every column, so they are linearly independent. Three linearly independent vectors in form a basis for .  The equation is the same as . Since we have a basis, every vector can be written this way, and the weights are unique. So the solution always exists, and it is unique!        "
},
{
  "id": "prac-3-which-b",
  "level": "2",
  "url": "practice-3-3.html#prac-3-which-b",
  "type": "Exercise",
  "number": "3.3.3.1",
  "title": "When is It Consistent?",
  "body": " When is It Consistent?   Let and . Describe all for which has a solution.    We leave and as letters. The augmented matrix is Using : The last row is all zeros before the bar. So the system is consistent only when . For example, works, but does not!  Here is another way to see it. The product is a linear combination of the columns, and both columns are on the same line. So has to be on that line too, which means it is a multiple of .   "
},
{
  "id": "prac-3-pivot-every-column",
  "level": "2",
  "url": "practice-3-3.html#prac-3-pivot-every-column",
  "type": "Exercise",
  "number": "3.3.3.2",
  "title": "A Pivot in Every Column.",
  "body": " A Pivot in Every Column   Suppose is a matrix with a pivot in every column. Fix any vector in . What can we conclude about the solutions to ? There are multiple explanations! We will say more about this in the next section.    Explain it with the augmented matrix.  After row operations, the augmented matrix looks like this, where each boxed star is a pivot, and the other stars can be any number: There is no row that is all zeros before the bar, so the system is always consistent . There is a pivot in every column before the bar, so there are no free variables, and the solution is unique .    Explain it with a basis.  Let be the columns of . There is a pivot in every column, so they are linearly independent. Three linearly independent vectors in form a basis for .  The equation is the same as . Since we have a basis, every vector can be written this way, and the weights are unique. So the solution always exists, and it is unique!   "
},
{
  "id": "homework-3-3",
  "level": "1",
  "url": "homework-3-3.html",
  "type": "Exercises",
  "number": "3.3.4",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.   What Does Geometric Description Mean?  Any time you are asked to provide a geometric description, you should state the dimension of the set and where it lives, such as a -dimensional space living in . Zero-dimensional sets are points, -dimensional sets can be described as lines, and -dimensional sets as planes. If it's all of , you would just write that (such as all of ).     Do They Span?   Consider the vectors     Put the vectors in the columns of a matrix . How many rows of have a pivot position?     Do the vectors span ? Why or why not?  No, because there is not a pivot in every row.    Does the equation have a solution for each in ?  No     What Can the Rank Be?   Let be a matrix and a vector in such that is inconsistent (i.e. admits no solutions). What are all the possible values for the rank of ? To get started, it might first be helpful to state what the rank is when is always consistent. We are considering the opposite situation in this question.   , , or       "
},
{
  "id": "note-geometric-description",
  "level": "2",
  "url": "homework-3-3.html#note-geometric-description",
  "type": "Note",
  "number": "3.3.10",
  "title": "What Does “Geometric Description” Mean?",
  "body": " What Does Geometric Description Mean?  Any time you are asked to provide a geometric description, you should state the dimension of the set and where it lives, such as a -dimensional space living in . Zero-dimensional sets are points, -dimensional sets can be described as lines, and -dimensional sets as planes. If it's all of , you would just write that (such as all of ).  "
},
{
  "id": "hw-4-span-r4",
  "level": "2",
  "url": "homework-3-3.html#hw-4-span-r4",
  "type": "Exercise",
  "number": "3.3.4.1",
  "title": "Do They Span?",
  "body": " Do They Span?   Consider the vectors     Put the vectors in the columns of a matrix . How many rows of have a pivot position?     Do the vectors span ? Why or why not?  No, because there is not a pivot in every row.    Does the equation have a solution for each in ?  No   "
},
{
  "id": "hw-4-possible-ranks",
  "level": "2",
  "url": "homework-3-3.html#hw-4-possible-ranks",
  "type": "Exercise",
  "number": "3.3.4.2",
  "title": "What Can the Rank Be?",
  "body": " What Can the Rank Be?   Let be a matrix and a vector in such that is inconsistent (i.e. admits no solutions). What are all the possible values for the rank of ? To get started, it might first be helpful to state what the rank is when is always consistent. We are considering the opposite situation in this question.   , , or  "
},
{
  "id": "subsec-parametric-vector-form",
  "level": "1",
  "url": "subsec-parametric-vector-form.html",
  "type": "Subsection",
  "number": "3.4.1",
  "title": "Parametric Vector Form",
  "body": " Parametric Vector Form  We see how to write a solution set as a linear combination of vectors, where the weights are the free variables. In this example, we solve a system in the form . In a few videos from now, we do this for any system .    Watch this first. The notes from the video are typed up below.      Solving a System with the Zero Vector   Suppose . Solve .    Step 1: Row reduce  Write the augmented matrix, and get it into reduced echelon form.  The right side is the zero vector, so we put four zeros after the bar: Using , , and : Using and : Using , we get reduced echelon form:     Step 2: Solve for the basic variables  Solve for the basic variables in terms of the free variables.  The pivots are in columns 1 and 2, so are basic variables, and are free.  , so .  , so .  In tuple notation, the solution is .    None of that is new. Now let's rewrite the solution in a more useful way!   Rewriting the Solution   Write the solution as a linear combination of vectors.    Step 1: Put it in a column  Write it as a column vector, with every free variable in every component.  There is no in the third component, so we artificially put it in as . We do the same thing with in the fourth component:     Step 2: Split it into a sum  Make one vector for each free variable.       Step 3: Factor out the free variables  Pull the free variable out of each vector.   This is parametric vector form ! For each free variable, there is a vector that goes with it.    So the solution set is all linear combinations of these two vectors. In other words, the solution set is !!   Parametric Vector Form  To express a solution set in parametric vector form : Row reduce the augmented matrix to reduced echelon form. Express each basic variable in terms of any free variables appearing in the equation. Write a typical solution as a vector whose entries depend on the free variables. Then decompose it into a linear combination , using the free variables as parameters.   Steps 1 and 2 are just like you would always do. Step 3 is what's new! Sometimes the solution also has a constant vector, without any free variable in front. We will see an example of that in a few videos.    Summary of Main Ideas    In parametric vector form, the solution is a linear combination of vectors, and the weights are the free variables.  There is one vector for each free variable.  If a free variable is missing from a component, put it in with a . This makes it a lot easier to split up!       "
},
{
  "id": "video-subsec-parametric-vector-form",
  "level": "2",
  "url": "subsec-parametric-vector-form.html#video-subsec-parametric-vector-form",
  "type": "Figure",
  "number": "3.4.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-parametric",
  "level": "2",
  "url": "subsec-parametric-vector-form.html#ex-parametric",
  "type": "Example",
  "number": "3.4.2",
  "title": "Solving a System with the Zero Vector.",
  "body": " Solving a System with the Zero Vector   Suppose . Solve .    Step 1: Row reduce  Write the augmented matrix, and get it into reduced echelon form.  The right side is the zero vector, so we put four zeros after the bar: Using , , and : Using and : Using , we get reduced echelon form:     Step 2: Solve for the basic variables  Solve for the basic variables in terms of the free variables.  The pivots are in columns 1 and 2, so are basic variables, and are free.  , so .  , so .  In tuple notation, the solution is .   "
},
{
  "id": "ex-parametric-rewrite",
  "level": "2",
  "url": "subsec-parametric-vector-form.html#ex-parametric-rewrite",
  "type": "Example",
  "number": "3.4.3",
  "title": "Rewriting the Solution.",
  "body": " Rewriting the Solution   Write the solution as a linear combination of vectors.    Step 1: Put it in a column  Write it as a column vector, with every free variable in every component.  There is no in the third component, so we artificially put it in as . We do the same thing with in the fourth component:     Step 2: Split it into a sum  Make one vector for each free variable.       Step 3: Factor out the free variables  Pull the free variable out of each vector.   This is parametric vector form ! For each free variable, there is a vector that goes with it.   "
},
{
  "id": "alg-parametric-vector-form",
  "level": "2",
  "url": "subsec-parametric-vector-form.html#alg-parametric-vector-form",
  "type": "Algorithm",
  "number": "3.4.4",
  "title": "Parametric Vector Form.",
  "body": " Parametric Vector Form  To express a solution set in parametric vector form : Row reduce the augmented matrix to reduced echelon form. Express each basic variable in terms of any free variables appearing in the equation. Write a typical solution as a vector whose entries depend on the free variables. Then decompose it into a linear combination , using the free variables as parameters.  "
},
{
  "id": "subsec-null-space",
  "level": "1",
  "url": "subsec-null-space.html",
  "type": "Subsection",
  "number": "3.4.2",
  "title": "Homogeneous Equations and the Null Space",
  "body": " Homogeneous Equations and the Null Space  A homogeneous equation is simply one in the form . The solution set is called the null space of . We can find a basis for the null space by writing the solution set in parametric vector form!    Watch this first. The notes from the video are typed up below.     Video correction: At 4:23, the null space is a subspace of , not .    Homogeneous Systems  A system of linear equations is homogeneous if it can be written in the form . A system is non-homogeneous if .    Homogeneous Systems are Always Consistent   is always consistent , because is a solution. This is called the trivial solution .    Checking the Trivial Solution   Take a quick guess. What is any matrix times the zero vector?    Your guess is correct, it's the zero vector! So .  But notice that the two zero vectors might have different sizes. If is , then the on the left is in , and the on the right is in .     Thinking About the Solution Set   Suppose . On the last page, we solved the homogeneous equation and got where and are any real numbers.    We just said that the zero vector is always a solution. How do we get ?  Set and .    Describe the solution set as a span.  We can replace and with other letters, like and . It's the same exact solution set: These are all of the linear combinations of the two vectors, so the solution set is .    What is the dimension of this span? Where does it live?  There are two vectors, and they are not multiples of each other, so they are linearly independent. The vectors have four components. So it is a -dimensional subspace of . That's a plane living in !     Null Space  Suppose is an matrix. The solution set to the homogeneous equation is a subspace of . This subspace is called the null space of , and we write it as .   Why ? The null space is made of 's, and has one component for each column of .   A Basis for the Null Space  When you solve in parametric vector form, the vectors that appear span the null space. Even better, those vectors form a basis for the null space!   So in our example, a basis for is . It's not completely obvious why these vectors are always linearly independent. We will see why on the next page.    Summary of Main Ideas    A homogeneous equation is in the form . It always has the trivial solution, .  The null space of is the solution set of . It lives in , where is the number of columns.  To find a basis for the null space, solve in parametric vector form. The vectors that appear are the basis!       "
},
{
  "id": "video-subsec-null-space",
  "level": "2",
  "url": "subsec-null-space.html#video-subsec-null-space",
  "type": "Figure",
  "number": "3.4.5",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-homogeneous",
  "level": "2",
  "url": "subsec-null-space.html#def-homogeneous",
  "type": "Definition",
  "number": "3.4.6",
  "title": "Homogeneous Systems.",
  "body": " Homogeneous Systems  A system of linear equations is homogeneous if it can be written in the form . A system is non-homogeneous if .  "
},
{
  "id": "fact-homogeneous-consistent",
  "level": "2",
  "url": "subsec-null-space.html#fact-homogeneous-consistent",
  "type": "Fact",
  "number": "3.4.7",
  "title": "Homogeneous Systems are Always Consistent.",
  "body": " Homogeneous Systems are Always Consistent   is always consistent , because is a solution. This is called the trivial solution .  "
},
{
  "id": "ex-trivial-solution",
  "level": "2",
  "url": "subsec-null-space.html#ex-trivial-solution",
  "type": "Example",
  "number": "3.4.8",
  "title": "Checking the Trivial Solution.",
  "body": " Checking the Trivial Solution   Take a quick guess. What is any matrix times the zero vector?    Your guess is correct, it's the zero vector! So .  But notice that the two zero vectors might have different sizes. If is , then the on the left is in , and the on the right is in .   "
},
{
  "id": "ex-homogeneous",
  "level": "2",
  "url": "subsec-null-space.html#ex-homogeneous",
  "type": "Example",
  "number": "3.4.9",
  "title": "Thinking About the Solution Set.",
  "body": " Thinking About the Solution Set   Suppose . On the last page, we solved the homogeneous equation and got where and are any real numbers.    We just said that the zero vector is always a solution. How do we get ?  Set and .    Describe the solution set as a span.  We can replace and with other letters, like and . It's the same exact solution set: These are all of the linear combinations of the two vectors, so the solution set is .    What is the dimension of this span? Where does it live?  There are two vectors, and they are not multiples of each other, so they are linearly independent. The vectors have four components. So it is a -dimensional subspace of . That's a plane living in !   "
},
{
  "id": "def-null-space",
  "level": "2",
  "url": "subsec-null-space.html#def-null-space",
  "type": "Definition",
  "number": "3.4.10",
  "title": "Null Space.",
  "body": " Null Space  Suppose is an matrix. The solution set to the homogeneous equation is a subspace of . This subspace is called the null space of , and we write it as .  "
},
{
  "id": "fact-null-space-basis",
  "level": "2",
  "url": "subsec-null-space.html#fact-null-space-basis",
  "type": "Fact",
  "number": "3.4.11",
  "title": "A Basis for the Null Space.",
  "body": " A Basis for the Null Space  When you solve in parametric vector form, the vectors that appear span the null space. Even better, those vectors form a basis for the null space!  "
},
{
  "id": "subsec-nullity",
  "level": "1",
  "url": "subsec-nullity.html",
  "type": "Subsection",
  "number": "3.4.3",
  "title": "Nullity and the Rank-Nullity Theorem",
  "body": " Nullity and the Rank-Nullity Theorem  The nullity is just the dimension of the null space, which is the number of free variables. We also learn one of the most fundamental linear algebra theorems, the rank-nullity theorem! If you know the rank, then you know the nullity, and vice versa.    Watch this first. The notes from the video are typed up below.     On the last page, we solved with free variables, and the null space was the span of vectors: That's not a coincidence, because each vector came from one of the free variables. But for the dimension to be , the vectors also have to be linearly independent.   Why are They Linearly Independent?   Look at the third and fourth components of these vectors. They go with the free variables, and : Why do these components automatically make the vectors linearly independent? This is a really good exercise to think through!    Suppose The third component says , so . The fourth component says , so . The only solution is the trivial one, so the vectors are linearly independent!  This will always happen, even with more vectors. Each vector has a in the spot for its own free variable, and all of the other vectors have a there.     Dimension of the Solution Set  When solving , the number of free variables is the dimension of the solution set.   Let's compare the two dimensions we've talked about: The dimension of the column space of is the number of linearly independent columns, which is the number of pivot columns . The dimension of the solution set to is the number of free variables, which is the number of pivot-free columns . We already have a name for the first one. Let's name the second one too!   Rank and Nullity  The rank of is the dimension of the column space of . The nullity of is the dimension of the null space of .    Finding the Rank and Nullity   Find the rank and nullity of . An echelon form of is .      There are pivot columns (columns 1 and 2), so the rank is .  There are pivot-free columns (columns 3 and 4), so the nullity is .  It's just a coincidence that they're both !    Now we can make a really big observation. What do you get if you add the rank and the nullity? A column either has a pivot or it doesn't, so together that's all of the columns! It seems kind of obvious when we say it this way, but it took a lot of work to get here.   The Rank-Nullity Theorem  Suppose is an matrix. Then Here is the number of columns of .    Possible Ranks and Nullities   Suppose is a matrix. What are the possible combinations of rank and nullity of ?    Step 1: Use the theorem  What does the rank-nullity theorem say here?  There are columns, so .    Step 2: List the combinations  List every combination that adds up to .   Possible combinations for a matrix   Rank Nullity         None of these numbers can be negative, so that's all of them.    Step 3: Think about the smallest one  If the rank is , what does look like?  If the rank is , then the column space is only the zero vector. So every column of is the zero vector, which means is all zeros!     Don't Forget About the Rows!  The rank also can't be bigger than the number of rows , because each row has at most one pivot. That didn't come up in this example, because we have rows and only columns. But for a matrix, the rank can only be , , or .     Summary of Main Ideas    Rank is the number of pivot columns, and nullity is the number of pivot-free columns.  Rank plus nullity is the number of columns. So if you know one, you know the other!  The rank can't be bigger than the number of rows or the number of columns.       "
},
{
  "id": "video-subsec-nullity",
  "level": "2",
  "url": "subsec-nullity.html#video-subsec-nullity",
  "type": "Figure",
  "number": "3.4.12",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-null-vectors-independent",
  "level": "2",
  "url": "subsec-nullity.html#ex-null-vectors-independent",
  "type": "Example",
  "number": "3.4.13",
  "title": "Why are They Linearly Independent?",
  "body": " Why are They Linearly Independent?   Look at the third and fourth components of these vectors. They go with the free variables, and : Why do these components automatically make the vectors linearly independent? This is a really good exercise to think through!    Suppose The third component says , so . The fourth component says , so . The only solution is the trivial one, so the vectors are linearly independent!  This will always happen, even with more vectors. Each vector has a in the spot for its own free variable, and all of the other vectors have a there.   "
},
{
  "id": "fact-dimension-null-space",
  "level": "2",
  "url": "subsec-nullity.html#fact-dimension-null-space",
  "type": "Fact",
  "number": "3.4.14",
  "title": "Dimension of the Solution Set.",
  "body": " Dimension of the Solution Set  When solving , the number of free variables is the dimension of the solution set.  "
},
{
  "id": "def-nullity",
  "level": "2",
  "url": "subsec-nullity.html#def-nullity",
  "type": "Definition",
  "number": "3.4.15",
  "title": "Rank and Nullity.",
  "body": " Rank and Nullity  The rank of is the dimension of the column space of . The nullity of is the dimension of the null space of .  "
},
{
  "id": "ex-rank-nullity",
  "level": "2",
  "url": "subsec-nullity.html#ex-rank-nullity",
  "type": "Example",
  "number": "3.4.16",
  "title": "Finding the Rank and Nullity.",
  "body": " Finding the Rank and Nullity   Find the rank and nullity of . An echelon form of is .      There are pivot columns (columns 1 and 2), so the rank is .  There are pivot-free columns (columns 3 and 4), so the nullity is .  It's just a coincidence that they're both !   "
},
{
  "id": "thm-rank-nullity",
  "level": "2",
  "url": "subsec-nullity.html#thm-rank-nullity",
  "type": "Theorem",
  "number": "3.4.17",
  "title": "The Rank-Nullity Theorem.",
  "body": " The Rank-Nullity Theorem  Suppose is an matrix. Then Here is the number of columns of .  "
},
{
  "id": "ex-rank-nullity-combinations",
  "level": "2",
  "url": "subsec-nullity.html#ex-rank-nullity-combinations",
  "type": "Example",
  "number": "3.4.18",
  "title": "Possible Ranks and Nullities.",
  "body": " Possible Ranks and Nullities   Suppose is a matrix. What are the possible combinations of rank and nullity of ?    Step 1: Use the theorem  What does the rank-nullity theorem say here?  There are columns, so .    Step 2: List the combinations  List every combination that adds up to .   Possible combinations for a matrix   Rank Nullity         None of these numbers can be negative, so that's all of them.    Step 3: Think about the smallest one  If the rank is , what does look like?  If the rank is , then the column space is only the zero vector. So every column of is the zero vector, which means is all zeros!   "
},
{
  "id": "warn-rank-rows",
  "level": "2",
  "url": "subsec-nullity.html#warn-rank-rows",
  "type": "Warning",
  "number": "3.4.20",
  "title": "Don’t Forget About the Rows!",
  "body": " Don't Forget About the Rows!  The rank also can't be bigger than the number of rows , because each row has at most one pivot. That didn't come up in this example, because we have rows and only columns. But for a matrix, the rank can only be , , or .  "
},
{
  "id": "subsec-supplemental",
  "level": "1",
  "url": "subsec-supplemental.html",
  "type": "Subsection",
  "number": "3.4.4",
  "title": "Supplemental Notes: Putting Rank and Nullity Together",
  "body": " Supplemental Notes: Putting Rank and Nullity Together   These notes are important for the homework! There is no video for this page. The definitions in this section are short, but they connect to almost everything we've learned so far. Here, we go through the questions you'll be asked, and how to think about each one.    Two spaces with two different homes  The column space and the null space of a matrix are very different! Suppose is , and think about the equation :  is made of 's: all of the 's that you can get from . It lives in , where is the number of rows .  is made of 's: all of the 's with . It lives in , where is the number of columns .  We also find them in very different ways, so let's find both for the same matrix.    Finding Both Spaces   Let . Find a basis for and a basis for , and describe each space.    Step 1: Row reduce  We need this for both of them. Get the matrix into reduced echelon form.   Using : Using and :     Step 2: The column space  Find a basis for the column space, and describe it.  The pivots are in columns 1 and 3, so we use columns 1 and 3 of the original matrix: The second column is redundant, because it is times the first. There are vectors in the basis, so the rank is , and is a plane living in .    Step 3: The null space  Find a basis for the null space, and describe it.  There is no shortcut here! We can't just pick out columns. We have to solve and write it in parametric vector form. The basic variables are and , and is free:  , so .     There is vector in the basis, so the nullity is , and is a line living in . As a check, the rank plus the nullity is , which is the number of columns!     Quick Check: Where Does It Live?   Suppose is a matrix. Where does the null space of live?      Yes! The null space is made of 's, and has one component for each of the columns.     Close! That's where the column space lives. The null space is made of 's, and has one component for each column .    It depends on the nullity.  Careful! The nullity tells you the dimension of the null space, but not where it lives. Where it lives only depends on the size of .     When you describe a space , say its dimension and where it lives. Zero-dimensional spaces are points, -dimensional spaces are lines, and -dimensional spaces are planes. After that, just say the number, like a -dimensional space living in . If it fills up the entire space, say that: all of .    Is always consistent? Compare the rank to the rows  We know that is consistent when is in . So it is always consistent when fills up the entire space it lives in. The dimension is the rank, and it lives in , so we compare the rank to the number of rows:  If the rank equals the number of rows, then is all of , and is always consistent.  If the rank is less than the number of rows, then does not fill up the space. So some 's work, and some don't.      Using the Rank   For each matrix, give a geometric description of . Then determine if is always consistent.    is a matrix, and the maximum number of linearly independent columns is .  The number of linearly independent columns is the rank, so the rank is , and is -dimensional. There are rows, so it lives in . A -dimensional space living in is all of !  Every vector in is in , so is always consistent .    is a matrix, and all of the columns are linearly independent.  There are columns, and they are linearly independent, so the rank is . There are rows, so is a plane living in .  A plane does not fill up , so is not always consistent . We can also see this because the rank ( ) is less than the number of rows ( ).     Quick Check: Always Consistent?   Suppose is a matrix with rank . Is consistent for every in ?     Yes, because the rank equals the number of rows.  Yes! is a -dimensional space living in , so it is all of .    No, because the rank is less than the number of columns.  Careful! For this question, compare the rank to the number of rows . Having fewer pivots than columns tells you that there are free variables, but it does not make a system inconsistent.    We can't tell without seeing the matrix.  We actually can! The rank and the size of the matrix are enough. Where does live, and what is its dimension?      Are the solutions unique? Compare the rank to the columns  Free variables come from pivot-free columns. So this time, we compare the rank to the number of columns:  If the rank equals the number of columns, then every column has a pivot. The nullity is , the columns are linearly independent, and is just a point, the zero vector. When has a solution, it is unique.  If the rank is less than the number of columns, then there is a free variable. The nullity is bigger than , and the columns are linearly dependent. When has a solution, it has infinitely many.      Quick Check: Can They Be Independent?   Suppose is a matrix. Can the columns of be linearly independent?     No, never.  Right! There are only rows, so there are at most pivots. That means at least of the columns are pivot-free, so the columns are always linearly dependent.    Yes, if the rank is .  Not quite. Rank means that there are only linearly independent columns, but there are columns. For all of the columns to be linearly independent, the rank would have to be .    Yes, if the rank is .  You're comparing the rank to the right number, the number of columns! But can the rank of this matrix be ? There are only rows, and each row has at most one pivot.      What can you figure out from the null space?  A lot! If you know the null space, you know the nullity. Then the rank-nullity theorem gives you the rank, and the rank tells you about the column space.    Answering Questions from the Null Space   Suppose is a matrix such that the solution set to consists of the vectors in the form for any real numbers . Notice that these vectors have components, since has columns.    Find a basis for the null space, and give a geometric description of it.  The solution set is already in parametric vector form! So a basis is , and is a plane living in .    What is the nullity of ? What is the rank of ?  The nullity is , because the null space is -dimensional. There are columns, so , and the rank is .    Are the columns of linearly independent or linearly dependent?  Linearly dependent. There are columns, but the rank is only . The rank would need to be for the columns to be linearly independent.    Give a geometric description of the column space of .  The dimension is the rank, which is . There are rows, so it lives in . So is a -dimensional space living in .    Suppose is any vector in . Is always consistent?  No.  does not fill up the space that it lives in, so some vectors are not in it. We can also see this because the rank ( ) is less than the number of rows ( ).     Quick Check: From the Null Space to the Rank   Suppose is a matrix, and is a line. What is the rank of ?      Yes! A line is -dimensional, so the nullity is . There are columns, so the rank is .     It looks like you used the rows. In the rank-nullity theorem, the rank and nullity add up to the number of columns .     That's the nullity! A line is -dimensional, so the nullity is . Now use the rank-nullity theorem to find the rank.     If the rank were , then every column would have a pivot, and the null space would just be a point. But here it is a line.      What the rank tells you, for an matrix    Compare If they are equal If the rank is smaller  Rank and rows ( ) is all of . is always consistent. does not fill up . is not always consistent.  Rank and columns ( ) The nullity is , and the columns are linearly independent. Solutions are unique, when they exist. The nullity is , and the columns are linearly dependent. If there is a solution, there are infinitely many.      Summary of Main Ideas    lives in (rows), and its dimension is the rank. lives in (columns), and its dimension is the nullity.  Always consistent? Compare the rank to the rows . Unique or independent? Compare the rank to the columns .  If you know the rank or the nullity, the rank-nullity theorem gives you the other one. From there, you can figure out almost everything else!       "
},
{
  "id": "ex-both-spaces",
  "level": "2",
  "url": "subsec-supplemental.html#ex-both-spaces",
  "type": "Example",
  "number": "3.4.21",
  "title": "Finding Both Spaces.",
  "body": " Finding Both Spaces   Let . Find a basis for and a basis for , and describe each space.    Step 1: Row reduce  We need this for both of them. Get the matrix into reduced echelon form.   Using : Using and :     Step 2: The column space  Find a basis for the column space, and describe it.  The pivots are in columns 1 and 3, so we use columns 1 and 3 of the original matrix: The second column is redundant, because it is times the first. There are vectors in the basis, so the rank is , and is a plane living in .    Step 3: The null space  Find a basis for the null space, and describe it.  There is no shortcut here! We can't just pick out columns. We have to solve and write it in parametric vector form. The basic variables are and , and is free:  , so .     There is vector in the basis, so the nullity is , and is a line living in . As a check, the rank plus the nullity is , which is the number of columns!   "
},
{
  "id": "check-where-null-lives",
  "level": "2",
  "url": "subsec-supplemental.html#check-where-null-lives",
  "type": "Checkpoint",
  "number": "3.4.22",
  "title": "Quick Check: Where Does It Live?",
  "body": " Quick Check: Where Does It Live?   Suppose is a matrix. Where does the null space of live?      Yes! The null space is made of 's, and has one component for each of the columns.     Close! That's where the column space lives. The null space is made of 's, and has one component for each column .    It depends on the nullity.  Careful! The nullity tells you the dimension of the null space, but not where it lives. Where it lives only depends on the size of .    "
},
{
  "id": "ex-always-consistent",
  "level": "2",
  "url": "subsec-supplemental.html#ex-always-consistent",
  "type": "Example",
  "number": "3.4.23",
  "title": "Using the Rank.",
  "body": " Using the Rank   For each matrix, give a geometric description of . Then determine if is always consistent.    is a matrix, and the maximum number of linearly independent columns is .  The number of linearly independent columns is the rank, so the rank is , and is -dimensional. There are rows, so it lives in . A -dimensional space living in is all of !  Every vector in is in , so is always consistent .    is a matrix, and all of the columns are linearly independent.  There are columns, and they are linearly independent, so the rank is . There are rows, so is a plane living in .  A plane does not fill up , so is not always consistent . We can also see this because the rank ( ) is less than the number of rows ( ).   "
},
{
  "id": "check-always-consistent",
  "level": "2",
  "url": "subsec-supplemental.html#check-always-consistent",
  "type": "Checkpoint",
  "number": "3.4.24",
  "title": "Quick Check: Always Consistent?",
  "body": " Quick Check: Always Consistent?   Suppose is a matrix with rank . Is consistent for every in ?     Yes, because the rank equals the number of rows.  Yes! is a -dimensional space living in , so it is all of .    No, because the rank is less than the number of columns.  Careful! For this question, compare the rank to the number of rows . Having fewer pivots than columns tells you that there are free variables, but it does not make a system inconsistent.    We can't tell without seeing the matrix.  We actually can! The rank and the size of the matrix are enough. Where does live, and what is its dimension?    "
},
{
  "id": "check-independent-columns",
  "level": "2",
  "url": "subsec-supplemental.html#check-independent-columns",
  "type": "Checkpoint",
  "number": "3.4.25",
  "title": "Quick Check: Can They Be Independent?",
  "body": " Quick Check: Can They Be Independent?   Suppose is a matrix. Can the columns of be linearly independent?     No, never.  Right! There are only rows, so there are at most pivots. That means at least of the columns are pivot-free, so the columns are always linearly dependent.    Yes, if the rank is .  Not quite. Rank means that there are only linearly independent columns, but there are columns. For all of the columns to be linearly independent, the rank would have to be .    Yes, if the rank is .  You're comparing the rank to the right number, the number of columns! But can the rank of this matrix be ? There are only rows, and each row has at most one pivot.    "
},
{
  "id": "ex-from-null-space",
  "level": "2",
  "url": "subsec-supplemental.html#ex-from-null-space",
  "type": "Example",
  "number": "3.4.26",
  "title": "Answering Questions from the Null Space.",
  "body": " Answering Questions from the Null Space   Suppose is a matrix such that the solution set to consists of the vectors in the form for any real numbers . Notice that these vectors have components, since has columns.    Find a basis for the null space, and give a geometric description of it.  The solution set is already in parametric vector form! So a basis is , and is a plane living in .    What is the nullity of ? What is the rank of ?  The nullity is , because the null space is -dimensional. There are columns, so , and the rank is .    Are the columns of linearly independent or linearly dependent?  Linearly dependent. There are columns, but the rank is only . The rank would need to be for the columns to be linearly independent.    Give a geometric description of the column space of .  The dimension is the rank, which is . There are rows, so it lives in . So is a -dimensional space living in .    Suppose is any vector in . Is always consistent?  No.  does not fill up the space that it lives in, so some vectors are not in it. We can also see this because the rank ( ) is less than the number of rows ( ).   "
},
{
  "id": "check-rank-from-null",
  "level": "2",
  "url": "subsec-supplemental.html#check-rank-from-null",
  "type": "Checkpoint",
  "number": "3.4.27",
  "title": "Quick Check: From the Null Space to the Rank.",
  "body": " Quick Check: From the Null Space to the Rank   Suppose is a matrix, and is a line. What is the rank of ?      Yes! A line is -dimensional, so the nullity is . There are columns, so the rank is .     It looks like you used the rows. In the rank-nullity theorem, the rank and nullity add up to the number of columns .     That's the nullity! A line is -dimensional, so the nullity is . Now use the rank-nullity theorem to find the rank.     If the rank were , then every column would have a pivot, and the null space would just be a point. But here it is a line.    "
},
{
  "id": "table-rank-summary",
  "level": "2",
  "url": "subsec-supplemental.html#table-rank-summary",
  "type": "Table",
  "number": "3.4.28",
  "title": "What the rank tells you, for an <span class=\"process-math\">\\(m \\times n\\)<\/span> matrix <span class=\"process-math\">\\(A\\)<\/span>",
  "body": " What the rank tells you, for an matrix    Compare If they are equal If the rank is smaller  Rank and rows ( ) is all of . is always consistent. does not fill up . is not always consistent.  Rank and columns ( ) The nullity is , and the columns are linearly independent. Solutions are unique, when they exist. The nullity is , and the columns are linearly dependent. If there is a solution, there are infinitely many.   "
},
{
  "id": "practice-3-4",
  "level": "1",
  "url": "practice-3-4.html",
  "type": "Exercises",
  "number": "3.4.5",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Column Space and Null Space   Let . The reduced echelon form of is .    Find a basis for the column space.  The only pivot is in column 1, so we use column 1 of the original matrix. A basis for is .    Find a basis for the null space.  We need to solve . The variables are free, and the first row says , so . Then So a basis for is .    Find the rank and nullity from your previous answers.  The rank is , and the nullity is . They add up to , which is the number of columns!     Linearly Independent Columns   Suppose is a matrix such that the columns are linearly independent.    Give a geometric description of the column space of . What is the rank of ?  There are linearly independent columns, so the rank is . The columns have components. So is a -dimensional space living in , which is all of !    Suppose is any vector in . Is the matrix equation always consistent? Use your answer in part (a) to justify your response.  Yes! Every in is in , so is always consistent.    What is the nullity of ?  The rank plus the nullity is , and the rank is . So the nullity is .    Give a geometric description of the solution set to the matrix equation .  It is a point (just the zero vector) living in .     Working Backwards from the Null Space   Suppose is a matrix such that the solution set to the matrix equation consists of vectors in the form for any real numbers .    What is the nullity of ? What is the rank of ?  The null space is a plane in , so the nullity is . There are columns, so , and the rank is .    Are the columns of linearly independent or linearly dependent?  Linearly dependent. The dimension of the column space is only , but there are columns. So there are redundant vectors.    Give a geometric description of the column space of .  It is a -dimensional space living in , which is all of .    Suppose is any vector in . Is the matrix equation always consistent?  Yes, because every in is in .     What if There is One More Vector?   Now suppose is a matrix, but this time the solution set to consists of vectors in the form for any real numbers . These three vectors are linearly independent. What changes?    What is the nullity of ? What is the rank of ?  The null space is a -dimensional space in , so the nullity is . Then , so the rank is .    Are the columns of linearly independent or linearly dependent?  Still linearly dependent, because the rank is less than the number of columns.    Give a geometric description of the column space of .  It is a -dimensional space living in . This time, it does not fill up .    Suppose is any vector in . Is the matrix equation always consistent?  No! is not all of , so there are some vectors that are not in it.     What Can the Rank Be?   Let be a matrix and a vector in such that is inconsistent. What are all the possible values for the rank of ? What are the possible values for the nullity of ?    First, think about the opposite situation. The equation is always consistent when is all of , which happens when the rank is .  Here, there is a that makes it inconsistent. So the rank must be less than , which means the rank is or .  There are columns, so the rank plus the nullity is . If the rank is , the nullity is . If the rank is , the nullity is . So the nullity is or .        "
},
{
  "id": "prac-4-both-spaces",
  "level": "2",
  "url": "practice-3-4.html#prac-4-both-spaces",
  "type": "Exercise",
  "number": "3.4.5.1",
  "title": "Column Space and Null Space.",
  "body": " Column Space and Null Space   Let . The reduced echelon form of is .    Find a basis for the column space.  The only pivot is in column 1, so we use column 1 of the original matrix. A basis for is .    Find a basis for the null space.  We need to solve . The variables are free, and the first row says , so . Then So a basis for is .    Find the rank and nullity from your previous answers.  The rank is , and the nullity is . They add up to , which is the number of columns!   "
},
{
  "id": "prac-4-seven",
  "level": "2",
  "url": "practice-3-4.html#prac-4-seven",
  "type": "Exercise",
  "number": "3.4.5.2",
  "title": "Linearly Independent Columns.",
  "body": " Linearly Independent Columns   Suppose is a matrix such that the columns are linearly independent.    Give a geometric description of the column space of . What is the rank of ?  There are linearly independent columns, so the rank is . The columns have components. So is a -dimensional space living in , which is all of !    Suppose is any vector in . Is the matrix equation always consistent? Use your answer in part (a) to justify your response.  Yes! Every in is in , so is always consistent.    What is the nullity of ?  The rank plus the nullity is , and the rank is . So the nullity is .    Give a geometric description of the solution set to the matrix equation .  It is a point (just the zero vector) living in .   "
},
{
  "id": "prac-4-from-null",
  "level": "2",
  "url": "practice-3-4.html#prac-4-from-null",
  "type": "Exercise",
  "number": "3.4.5.3",
  "title": "Working Backwards from the Null Space.",
  "body": " Working Backwards from the Null Space   Suppose is a matrix such that the solution set to the matrix equation consists of vectors in the form for any real numbers .    What is the nullity of ? What is the rank of ?  The null space is a plane in , so the nullity is . There are columns, so , and the rank is .    Are the columns of linearly independent or linearly dependent?  Linearly dependent. The dimension of the column space is only , but there are columns. So there are redundant vectors.    Give a geometric description of the column space of .  It is a -dimensional space living in , which is all of .    Suppose is any vector in . Is the matrix equation always consistent?  Yes, because every in is in .   "
},
{
  "id": "prac-4-one-more",
  "level": "2",
  "url": "practice-3-4.html#prac-4-one-more",
  "type": "Exercise",
  "number": "3.4.5.4",
  "title": "What if There is One More Vector?",
  "body": " What if There is One More Vector?   Now suppose is a matrix, but this time the solution set to consists of vectors in the form for any real numbers . These three vectors are linearly independent. What changes?    What is the nullity of ? What is the rank of ?  The null space is a -dimensional space in , so the nullity is . Then , so the rank is .    Are the columns of linearly independent or linearly dependent?  Still linearly dependent, because the rank is less than the number of columns.    Give a geometric description of the column space of .  It is a -dimensional space living in . This time, it does not fill up .    Suppose is any vector in . Is the matrix equation always consistent?  No! is not all of , so there are some vectors that are not in it.   "
},
{
  "id": "prac-4-inconsistent",
  "level": "2",
  "url": "practice-3-4.html#prac-4-inconsistent",
  "type": "Exercise",
  "number": "3.4.5.5",
  "title": "What Can the Rank Be?",
  "body": " What Can the Rank Be?   Let be a matrix and a vector in such that is inconsistent. What are all the possible values for the rank of ? What are the possible values for the nullity of ?    First, think about the opposite situation. The equation is always consistent when is all of , which happens when the rank is .  Here, there is a that makes it inconsistent. So the rank must be less than , which means the rank is or .  There are columns, so the rank plus the nullity is . If the rank is , the nullity is . If the rank is , the nullity is . So the nullity is or .   "
},
{
  "id": "homework-3-4",
  "level": "1",
  "url": "homework-3-4.html",
  "type": "Exercises",
  "number": "3.4.6",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Column Space and Null Space   Let . The reduced echelon form of is .    Find the solution set to , and write your answer in parametric vector form.     Find a basis for the column space of , and give a geometric description of the column space.  . It is a -dimensional space living in .    Find a basis for the null space of , and give a geometric description of the null space.  . It is a plane living in .    State the rank and nullity of , and confirm that the rank-nullity theorem holds.  The rank is and the nullity is , and .     Is It in the Column Space? The Null Space?   Let . For each vector, determine if it is in , and determine if it is in .     It is in both and .     It is in neither nor .     Linearly Independent Columns   Suppose is a matrix such that the columns are linearly independent.    Give a geometric description of the column space of . What is the rank of ?  It is a -dimensional space living in . The rank is .    Suppose is any vector in . Is the matrix equation always consistent? Use your answer in part (a) to justify your response.  No    What is the nullity of ?     Give a geometric description of the solution set to the matrix equation .  A point (the zero vector) living in     Only the Zero Vector   Suppose is a matrix such that the only solution to the matrix equation is .    What is the nullity of ?     What is the rank of ?     Are the columns of linearly independent or linearly dependent?  Linearly independent    Give a geometric description of the column space of .  All of    Suppose is any vector in . Is the matrix equation always consistent? Justify your response with your answer to part (d).  Yes     When the Null Space is a Line   Suppose is a matrix such that the solution set to the matrix equation consists of vectors in the form for any real number (so the solution set is a line in ).    What is the nullity of ? What is the rank of ?  The nullity is , and the rank is .    Are the columns of linearly independent or linearly dependent?  Linearly dependent    Give a geometric description of the column space of .  All of    Suppose is any vector in . Is the matrix equation always consistent? Justify your response with your answer to part (c).  Yes        "
},
{
  "id": "hw-4-spaces",
  "level": "2",
  "url": "homework-3-4.html#hw-4-spaces",
  "type": "Exercise",
  "number": "3.4.6.1",
  "title": "Column Space and Null Space.",
  "body": " Column Space and Null Space   Let . The reduced echelon form of is .    Find the solution set to , and write your answer in parametric vector form.     Find a basis for the column space of , and give a geometric description of the column space.  . It is a -dimensional space living in .    Find a basis for the null space of , and give a geometric description of the null space.  . It is a plane living in .    State the rank and nullity of , and confirm that the rank-nullity theorem holds.  The rank is and the nullity is , and .   "
},
{
  "id": "hw-4-in-which",
  "level": "2",
  "url": "homework-3-4.html#hw-4-in-which",
  "type": "Exercise",
  "number": "3.4.6.2",
  "title": "Is It in the Column Space? The Null Space?",
  "body": " Is It in the Column Space? The Null Space?   Let . For each vector, determine if it is in , and determine if it is in .     It is in both and .     It is in neither nor .   "
},
{
  "id": "hw-4-independent",
  "level": "2",
  "url": "homework-3-4.html#hw-4-independent",
  "type": "Exercise",
  "number": "3.4.6.3",
  "title": "Linearly Independent Columns.",
  "body": " Linearly Independent Columns   Suppose is a matrix such that the columns are linearly independent.    Give a geometric description of the column space of . What is the rank of ?  It is a -dimensional space living in . The rank is .    Suppose is any vector in . Is the matrix equation always consistent? Use your answer in part (a) to justify your response.  No    What is the nullity of ?     Give a geometric description of the solution set to the matrix equation .  A point (the zero vector) living in   "
},
{
  "id": "hw-4-trivial-only",
  "level": "2",
  "url": "homework-3-4.html#hw-4-trivial-only",
  "type": "Exercise",
  "number": "3.4.6.4",
  "title": "Only the Zero Vector.",
  "body": " Only the Zero Vector   Suppose is a matrix such that the only solution to the matrix equation is .    What is the nullity of ?     What is the rank of ?     Are the columns of linearly independent or linearly dependent?  Linearly independent    Give a geometric description of the column space of .  All of    Suppose is any vector in . Is the matrix equation always consistent? Justify your response with your answer to part (d).  Yes   "
},
{
  "id": "hw-4-line",
  "level": "2",
  "url": "homework-3-4.html#hw-4-line",
  "type": "Exercise",
  "number": "3.4.6.5",
  "title": "When the Null Space is a Line.",
  "body": " When the Null Space is a Line   Suppose is a matrix such that the solution set to the matrix equation consists of vectors in the form for any real number (so the solution set is a line in ).    What is the nullity of ? What is the rank of ?  The nullity is , and the rank is .    Are the columns of linearly independent or linearly dependent?  Linearly dependent    Give a geometric description of the column space of .  All of    Suppose is any vector in . Is the matrix equation always consistent? Justify your response with your answer to part (c).  Yes   "
},
{
  "id": "subsec-non-homogeneous",
  "level": "1",
  "url": "subsec-non-homogeneous.html",
  "type": "Subsection",
  "number": "3.5.1",
  "title": "Solving Non-Homogeneous Systems",
  "body": " Solving Non-Homogeneous Systems  A non-homogeneous equation is in the form , where is non-zero. We solve one in parametric vector form, and we compare the solution set to the homogeneous case.    Watch this first. The notes from the video are typed up below.      Solving Both Systems at Once   Solve the non-homogeneous system and compare it to the solution to the homogeneous system, which has the same left side, but all zeros on the right side.    Step 1: Set them up  Write both augmented matrices. What is different about them?   Non-homogeneous:   Homogeneous:   The only difference is what's on the right side of the bar! So we can use the same row operations for both.    Step 2: Row reduce  Get both into reduced echelon form.  Start with the non-homogeneous system: Using : Using : The homogeneous system uses the same row operations. The zeros on the right side always stay zeros, no matter what row operations you do:   Notice the last after the bar in the non-homogeneous system. That was not guaranteed! If it had been any other number, the system would be inconsistent .    Step 3: Solve for the basic variables  Solve for the basic variables, and .   Non-homogeneous:  and  Homogeneous:  and  They're almost the same thing! But the non-homogeneous case has the constants and .    Step 4: Parametric vector form  Write both solutions in parametric vector form.  For the non-homogeneous system, we need an extra vector for the constants. Put a wherever there is no constant: The homogeneous system is the same, but without the constant vector:     So the two solution sets are almost identical! We get the same linear combinations with the free variables as parameters. In the non-homogeneous case, there is also a constant vector added to it.    Summary of Main Ideas    Solve a non-homogeneous system the same way as always. Just keep track of how the right side changes.  In parametric vector form, a non-homogeneous solution has a constant vector, plus the solution to the homogeneous system.  A homogeneous system is always consistent, but a non-homogeneous system might not be. Check for that first!       "
},
{
  "id": "video-subsec-non-homogeneous",
  "level": "2",
  "url": "subsec-non-homogeneous.html#video-subsec-non-homogeneous",
  "type": "Figure",
  "number": "3.5.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-non-homogeneous",
  "level": "2",
  "url": "subsec-non-homogeneous.html#ex-non-homogeneous",
  "type": "Example",
  "number": "3.5.2",
  "title": "Solving Both Systems at Once.",
  "body": " Solving Both Systems at Once   Solve the non-homogeneous system and compare it to the solution to the homogeneous system, which has the same left side, but all zeros on the right side.    Step 1: Set them up  Write both augmented matrices. What is different about them?   Non-homogeneous:   Homogeneous:   The only difference is what's on the right side of the bar! So we can use the same row operations for both.    Step 2: Row reduce  Get both into reduced echelon form.  Start with the non-homogeneous system: Using : Using : The homogeneous system uses the same row operations. The zeros on the right side always stay zeros, no matter what row operations you do:   Notice the last after the bar in the non-homogeneous system. That was not guaranteed! If it had been any other number, the system would be inconsistent .    Step 3: Solve for the basic variables  Solve for the basic variables, and .   Non-homogeneous:  and  Homogeneous:  and  They're almost the same thing! But the non-homogeneous case has the constants and .    Step 4: Parametric vector form  Write both solutions in parametric vector form.  For the non-homogeneous system, we need an extra vector for the constants. Put a wherever there is no constant: The homogeneous system is the same, but without the constant vector:    "
},
{
  "id": "subsec-geometry-solutions",
  "level": "1",
  "url": "subsec-geometry-solutions.html",
  "type": "Subsection",
  "number": "3.5.2",
  "title": "The Geometry of Solution Sets",
  "body": " The Geometry of Solution Sets  We continue the example from the last page to get a geometric description of the solution set. If a non-homogeneous system is consistent, then its solution set is a translation of the null space of . In other words, it's the null space, just shifted over!    Watch this first. The notes from the video are typed up below.      Describing Both Solution Sets   On the last page, we found both solution sets. Give a geometric description of each one.    The homogeneous case:  This is every linear combination of two vectors, so it is a span: The two vectors are linearly independent, so it is a plane through the origin living in . It is a subspace, and all subspaces go through the origin.    The non-homogeneous case:  The part with and is everything in the null space. Then we add the constant vector to it: You can think of this vector as shifting the original plane over. So it is a plane through the point living in . It does not go through the origin, so it is not a subspace!     Solution Set to  Suppose is an matrix, is non-zero, and is consistent . Let be the solution set. Then is not a subspace of . However, there is a vector so that That is, is a translation of the solution set to .   Why do we need the system to be consistent? If it's not, then there are no solutions in , so there's nothing to describe!  Here is how to visualize it when the null space is a plane in . On the left, the plane goes through the origin, so it could be the null space of some matrix. On the right, the same plane is shifted over by .   Two planes in three dimensions that are parallel to each other. The first plane, Nul(A), goes through the origin. The second plane, Nul(A) + w, is the first plane shifted by the vector w, which starts at the origin and ends on the second plane.    Try it! Here is a smaller example that you can move around. The matrix is , so the null space is the line . Drag , or type in its entries, and watch the solution set move. What stays the same? What happens when you bring back to the origin?   Of course, solution sets can have different dimensions. They're not always planes! You could have a -dimensional solution set living in . We just draw planes in because they give us a nice picture.   What if the Null Space is Just a Point?  If , then , which is just the one vector . So if is consistent, the solution is unique !!     Summary of Main Ideas    The solution set to is the null space. It goes through the origin, and it is a subspace.  If is consistent, its solution set is the null space shifted over by a vector . If , it misses the origin, so it is not a subspace.  The two solution sets have the same dimension, and they are parallel to each other.       "
},
{
  "id": "video-subsec-geometry-solutions",
  "level": "2",
  "url": "subsec-geometry-solutions.html#video-subsec-geometry-solutions",
  "type": "Figure",
  "number": "3.5.3",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-describe-solution-sets",
  "level": "2",
  "url": "subsec-geometry-solutions.html#ex-describe-solution-sets",
  "type": "Example",
  "number": "3.5.4",
  "title": "Describing Both Solution Sets.",
  "body": " Describing Both Solution Sets   On the last page, we found both solution sets. Give a geometric description of each one.    The homogeneous case:  This is every linear combination of two vectors, so it is a span: The two vectors are linearly independent, so it is a plane through the origin living in . It is a subspace, and all subspaces go through the origin.    The non-homogeneous case:  The part with and is everything in the null space. Then we add the constant vector to it: You can think of this vector as shifting the original plane over. So it is a plane through the point living in . It does not go through the origin, so it is not a subspace!   "
},
{
  "id": "thm-solution-set-translation",
  "level": "2",
  "url": "subsec-geometry-solutions.html#thm-solution-set-translation",
  "type": "Theorem",
  "number": "3.5.5",
  "title": "Solution Set to <span class=\"process-math\">\\(A\\vec{x} = \\vec{b}\\)<\/span>.",
  "body": " Solution Set to  Suppose is an matrix, is non-zero, and is consistent . Let be the solution set. Then is not a subspace of . However, there is a vector so that That is, is a translation of the solution set to .  "
},
{
  "id": "rem-unique-solutions",
  "level": "2",
  "url": "subsec-geometry-solutions.html#rem-unique-solutions",
  "type": "Remark",
  "number": "3.5.6",
  "title": "What if the Null Space is Just a Point?",
  "body": " What if the Null Space is Just a Point?  If , then , which is just the one vector . So if is consistent, the solution is unique !!  "
},
{
  "id": "practice-3-5",
  "level": "1",
  "url": "practice-3-5.html",
  "type": "Exercises",
  "number": "3.5.3",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Comparing Two Solution Sets   Let and .    Find the solution set of . Write your answer in parametric vector form.  Start with the augmented matrix: Using : The variables are free, and . So     What is the solution set of ? You shouldn't need any new computations!  It's the same thing, but without the constant vector:     Give a geometric description of both solution sets. How are they related?  Both are planes living in . The solution set of goes through the origin. The solution set of is the same plane, just shifted over by . So the two planes are parallel!        "
},
{
  "id": "prac-5-compare",
  "level": "2",
  "url": "practice-3-5.html#prac-5-compare",
  "type": "Exercise",
  "number": "3.5.3.1",
  "title": "Comparing Two Solution Sets.",
  "body": " Comparing Two Solution Sets   Let and .    Find the solution set of . Write your answer in parametric vector form.  Start with the augmented matrix: Using : The variables are free, and . So     What is the solution set of ? You shouldn't need any new computations!  It's the same thing, but without the constant vector:     Give a geometric description of both solution sets. How are they related?  Both are planes living in . The solution set of goes through the origin. The solution set of is the same plane, just shifted over by . So the two planes are parallel!   "
},
{
  "id": "homework-3-5",
  "level": "1",
  "url": "homework-3-5.html",
  "type": "Exercises",
  "number": "3.5.4",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Comparing Solution Sets   Let . It is recommended that you complete parts (a) and (b) together.    Use elimination to find the solution set of . Write your answer in parametric vector form.     Use elimination to find the solution set of . Write your answer in parametric vector form.     Provide a geometric comparison of your solution sets in part (a) and part (b). Be sure to include in your description the type of geometric object for each solution set (line, plane, 3D space, etc.), where each solution set lives ( , , , etc.), and any relationship(s) between the two sets.  Both are planes living in . The first one goes through the origin. The second one is the first one shifted over by , so they are parallel.     True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    A homogeneous equation is always consistent.  True    If is a solution to , then so is , where is any solution to .  True    For every matrix and every vector , the solution set of is a translation of the null space of .  False        "
},
{
  "id": "hw-4-compare",
  "level": "2",
  "url": "homework-3-5.html#hw-4-compare",
  "type": "Exercise",
  "number": "3.5.4.1",
  "title": "Comparing Solution Sets.",
  "body": " Comparing Solution Sets   Let . It is recommended that you complete parts (a) and (b) together.    Use elimination to find the solution set of . Write your answer in parametric vector form.     Use elimination to find the solution set of . Write your answer in parametric vector form.     Provide a geometric comparison of your solution sets in part (a) and part (b). Be sure to include in your description the type of geometric object for each solution set (line, plane, 3D space, etc.), where each solution set lives ( , , , etc.), and any relationship(s) between the two sets.  Both are planes living in . The first one goes through the origin. The second one is the first one shifted over by , so they are parallel.   "
},
{
  "id": "hw-4-true-false",
  "level": "2",
  "url": "homework-3-5.html#hw-4-true-false",
  "type": "Exercise",
  "number": "3.5.4.2",
  "title": "True or False.",
  "body": " True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    A homogeneous equation is always consistent.  True    If is a solution to , then so is , where is any solution to .  True    For every matrix and every vector , the solution set of is a translation of the null space of .  False   "
},
{
  "id": "subsec-linear-transformations",
  "level": "1",
  "url": "subsec-linear-transformations.html",
  "type": "Subsection",
  "number": "4.1.1",
  "title": "Transformations and Linear Transformations",
  "body": " Transformations and Linear Transformations  Linear transformations are really at the heart of linear algebra! We start with what a transformation is, which is just another word for a function. Then we learn what makes one linear .    Watch this first. The notes from the video are typed up below.     Let's start with a function you've seen many times, . You put in a real number, and you get out a real number, so we write . The input gets sent to , so we say that is the image of .   Graph of the parabola f(x) = x squared, with the point (2, 4) marked to show that f(2) = 4.   Both the inputs and the outputs come from . But we only ever get outputs that are or bigger, so the range is . Now let's do the same thing, but with vectors!   Transformation  A transformation (or function, or mapping) from to is a rule that assigns to each vector in a vector in . We write . is the domain . This is where the inputs live. is the codomain . This is where the outputs live. is the image of . The set of all images is the range of .     A diagram with two ovals. The left oval is the domain, and it contains a vector x. An arrow labeled T goes from x to T(x) in the right oval, which is the codomain. A shaded region inside the codomain is labeled range.   The range lives inside the codomain, but it might not fill up the whole thing. For , the codomain is all of , but the range is only .   Linear Transformation  A transformation is linear if for all vectors and all scalars .   So for a linear transformation, you can pull scalars out, and you can split up sums!   Is It Linear?   Let .    Step 1: Understand the transformation  What are the domain and codomain of ? What is the image of ?  The input has two components, and the output has three. So . The domain is , and the codomain is .       Step 2: Scalar multiplication  Check the first property. Let . Is ?   Every component has a in it, so we can factor it out. The first property works!    Step 3: Addition  Check the second property. Let and . Is ?   We just put the terms with a together and the terms with a together. Both properties work, so  is linear !    What does it look like when a transformation is not linear? There's a quick check that catches a lot of them.   A Quick Check  If is linear, then . So if is not the zero vector, then is not linear!    A Transformation That is Not Linear   Let . This just moves every point one unit to the right.    Is linear?  Plug in the zero vector: This is not the zero vector, so is not linear !    Why does a linear transformation always send to ?  Use the first property with . Then .     Careful!  This check only goes one way. If , then  might be linear, but you still have to check both properties. For example, has , but it's not linear, because and .     Summary of Main Ideas    A transformation takes in vectors from the domain , and gives you vectors in the codomain .  The range is all of the outputs you actually get.  is linear if you can pull out scalars and split up sums.  If , then is not linear.       "
},
{
  "id": "video-subsec-linear-transformations",
  "level": "2",
  "url": "subsec-linear-transformations.html#video-subsec-linear-transformations",
  "type": "Figure",
  "number": "4.1.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-transformation",
  "level": "2",
  "url": "subsec-linear-transformations.html#def-transformation",
  "type": "Definition",
  "number": "4.1.2",
  "title": "Transformation.",
  "body": " Transformation  A transformation (or function, or mapping) from to is a rule that assigns to each vector in a vector in . We write . is the domain . This is where the inputs live. is the codomain . This is where the outputs live. is the image of . The set of all images is the range of .   "
},
{
  "id": "def-linear-transformation",
  "level": "2",
  "url": "subsec-linear-transformations.html#def-linear-transformation",
  "type": "Definition",
  "number": "4.1.3",
  "title": "Linear Transformation.",
  "body": " Linear Transformation  A transformation is linear if for all vectors and all scalars .  "
},
{
  "id": "ex-is-it-linear",
  "level": "2",
  "url": "subsec-linear-transformations.html#ex-is-it-linear",
  "type": "Example",
  "number": "4.1.4",
  "title": "Is It Linear?",
  "body": " Is It Linear?   Let .    Step 1: Understand the transformation  What are the domain and codomain of ? What is the image of ?  The input has two components, and the output has three. So . The domain is , and the codomain is .       Step 2: Scalar multiplication  Check the first property. Let . Is ?   Every component has a in it, so we can factor it out. The first property works!    Step 3: Addition  Check the second property. Let and . Is ?   We just put the terms with a together and the terms with a together. Both properties work, so  is linear !   "
},
{
  "id": "fact-t-of-zero",
  "level": "2",
  "url": "subsec-linear-transformations.html#fact-t-of-zero",
  "type": "Fact",
  "number": "4.1.5",
  "title": "A Quick Check.",
  "body": " A Quick Check  If is linear, then . So if is not the zero vector, then is not linear!  "
},
{
  "id": "ex-not-linear",
  "level": "2",
  "url": "subsec-linear-transformations.html#ex-not-linear",
  "type": "Example",
  "number": "4.1.6",
  "title": "A Transformation That is Not Linear.",
  "body": " A Transformation That is Not Linear   Let . This just moves every point one unit to the right.    Is linear?  Plug in the zero vector: This is not the zero vector, so is not linear !    Why does a linear transformation always send to ?  Use the first property with . Then .   "
},
{
  "id": "warn-t-of-zero",
  "level": "2",
  "url": "subsec-linear-transformations.html#warn-t-of-zero",
  "type": "Warning",
  "number": "4.1.7",
  "title": "Careful!",
  "body": " Careful!  This check only goes one way. If , then  might be linear, but you still have to check both properties. For example, has , but it's not linear, because and .  "
},
{
  "id": "subsec-linear-properties",
  "level": "1",
  "url": "subsec-linear-properties.html",
  "type": "Subsection",
  "number": "4.1.2",
  "title": "Properties of Linear Transformations",
  "body": " Properties of Linear Transformations  Linear transformations are really well-behaved! If you know what a linear transformation does to just a few vectors, then you can figure out what it does to any linear combination of them.    Watch this first. The notes from the video are typed up below.     Put the two properties together, and you get So linear transformations preserve linear combinations ! Here is how we use it.   Finding an Output from Two Others   Suppose is a linear transformation such that Find .    Step 1: Write it as a linear combination  Write as a linear combination of and .  Why do we want to do this? We only know what does to and . So we want to write using those two vectors!  We need weights and so that . That's a linear system, so use an augmented matrix: Using : Using : Using : Using : So and :     Step 2: Use linearity  Apply to both sides, and use that is linear.   We couldn't do this step if we didn't know that was linear!    Step 3: Plug in the outputs  Plug in what we know, and simplify.       Those same three steps always work. But it's even easier when we know what does to , because then the first step is really quick!   Using the Standard Basis Vectors   Suppose is a linear transformation such that where , , and . Find .    Step 1: Write it as a linear combination  Write as a linear combination of .  No row reduction needed! The weights are just the components: .    Step 2: Use linearity  Use linearity.       Step 3: Plug in the outputs  Plug in what we know.       There was nothing special about . On the next page, we do this same thing with any vector, and we get a formula for !    Summary of Main Ideas    Linear transformations preserve linear combinations.  To find an output: write the input as a linear combination of vectors you know, use linearity, and plug in the outputs.  If you know , then you know everything about !       "
},
{
  "id": "video-subsec-linear-properties",
  "level": "2",
  "url": "subsec-linear-properties.html#video-subsec-linear-properties",
  "type": "Figure",
  "number": "4.1.8",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-linear-two-vectors",
  "level": "2",
  "url": "subsec-linear-properties.html#ex-linear-two-vectors",
  "type": "Example",
  "number": "4.1.9",
  "title": "Finding an Output from Two Others.",
  "body": " Finding an Output from Two Others   Suppose is a linear transformation such that Find .    Step 1: Write it as a linear combination  Write as a linear combination of and .  Why do we want to do this? We only know what does to and . So we want to write using those two vectors!  We need weights and so that . That's a linear system, so use an augmented matrix: Using : Using : Using : Using : So and :     Step 2: Use linearity  Apply to both sides, and use that is linear.   We couldn't do this step if we didn't know that was linear!    Step 3: Plug in the outputs  Plug in what we know, and simplify.      "
},
{
  "id": "ex-linear-standard-basis",
  "level": "2",
  "url": "subsec-linear-properties.html#ex-linear-standard-basis",
  "type": "Example",
  "number": "4.1.10",
  "title": "Using the Standard Basis Vectors.",
  "body": " Using the Standard Basis Vectors   Suppose is a linear transformation such that where , , and . Find .    Step 1: Write it as a linear combination  Write as a linear combination of .  No row reduction needed! The weights are just the components: .    Step 2: Use linearity  Use linearity.       Step 3: Plug in the outputs  Plug in what we know.      "
},
{
  "id": "subsec-standard-matrix",
  "level": "1",
  "url": "subsec-standard-matrix.html",
  "type": "Subsection",
  "number": "4.1.3",
  "title": "The Standard Matrix of a Linear Transformation",
  "body": " The Standard Matrix of a Linear Transformation  Every linear transformation can be written as a matrix times a vector! The matrix is called the standard matrix, and its columns are the images of .    Watch this first. The notes from the video are typed up below.      Video correction: At 6:47, the answer should be , not .   A Formula for the Last Example   On the last page, we had a linear transformation with Find a formula for .    Step 1: Find the formula  Do the same three steps as before, but with letters.  The weights are the components, so . Then     Step 2: Write it with a matrix  The middle line is a linear combination of vectors. Write it as a matrix times a vector.  The vectors go in the columns, and the weights go in the vector: Look at the columns of this matrix. They are exactly , , and !    This always happens, and the matrix has a name.   The Standard Matrix  Suppose is a linear transformation. Then there is an matrix such that . Moreover, where are the standard basis vectors of . We call the standard matrix of .   It goes the other way too: every transformation in the form is linear. So linear transformations and matrices are really the same thing!   Watch the Order!  If , then the standard matrix is . That's the reverse of the order you write in the mapping! For example, if , then the matrix is . This makes sense, because there is one column for each of the inputs , and each output has components.    Finding and Using the Standard Matrix   Let be linear, where     Step 1: Figure out the sizes  What are and ? What size is the standard matrix?  There are two standard basis vectors, so the inputs are in , and . The outputs are in , so . The standard matrix is .    Step 2: Find the matrix  Find the standard matrix.  Put the images in the columns:     Step 3: Use it  Use the standard matrix to compute .         Summary of Main Ideas    Every linear transformation can be written as , where is the standard matrix.  To find , put in the columns.  If , then is .       "
},
{
  "id": "video-subsec-standard-matrix",
  "level": "2",
  "url": "subsec-standard-matrix.html#video-subsec-standard-matrix",
  "type": "Figure",
  "number": "4.1.11",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-general-formula",
  "level": "2",
  "url": "subsec-standard-matrix.html#ex-general-formula",
  "type": "Example",
  "number": "4.1.12",
  "title": "A Formula for the Last Example.",
  "body": " A Formula for the Last Example   On the last page, we had a linear transformation with Find a formula for .    Step 1: Find the formula  Do the same three steps as before, but with letters.  The weights are the components, so . Then     Step 2: Write it with a matrix  The middle line is a linear combination of vectors. Write it as a matrix times a vector.  The vectors go in the columns, and the weights go in the vector: Look at the columns of this matrix. They are exactly , , and !   "
},
{
  "id": "thm-standard-matrix",
  "level": "2",
  "url": "subsec-standard-matrix.html#thm-standard-matrix",
  "type": "Theorem",
  "number": "4.1.13",
  "title": "The Standard Matrix.",
  "body": " The Standard Matrix  Suppose is a linear transformation. Then there is an matrix such that . Moreover, where are the standard basis vectors of . We call the standard matrix of .  "
},
{
  "id": "warn-standard-matrix-size",
  "level": "2",
  "url": "subsec-standard-matrix.html#warn-standard-matrix-size",
  "type": "Warning",
  "number": "4.1.14",
  "title": "Watch the Order!",
  "body": " Watch the Order!  If , then the standard matrix is . That's the reverse of the order you write in the mapping! For example, if , then the matrix is . This makes sense, because there is one column for each of the inputs , and each output has components.  "
},
{
  "id": "ex-find-standard-matrix",
  "level": "2",
  "url": "subsec-standard-matrix.html#ex-find-standard-matrix",
  "type": "Example",
  "number": "4.1.15",
  "title": "Finding and Using the Standard Matrix.",
  "body": " Finding and Using the Standard Matrix   Let be linear, where     Step 1: Figure out the sizes  What are and ? What size is the standard matrix?  There are two standard basis vectors, so the inputs are in , and . The outputs are in , so . The standard matrix is .    Step 2: Find the matrix  Find the standard matrix.  Put the images in the columns:     Step 3: Use it  Use the standard matrix to compute .      "
},
{
  "id": "practice-4-1",
  "level": "1",
  "url": "practice-4-1.html",
  "type": "Exercises",
  "number": "4.1.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Finding the Standard Matrix from a Formula   Suppose     State the domain and codomain of .  The input has components, and the output has . So the domain is , and the codomain is .    Find the standard matrix by plugging in and .   These are the columns, so the standard matrix is .    Find the standard matrix in another way: split up the terms with and the terms with .   We get the same matrix!     Using Linearity   Let be a linear transformation with and .    Find .     Find .   Notice that we never had to know what and are!     Is It Linear?   Determine whether each transformation is linear.     Not linear. , which is not the zero vector.     Linear! We can write it as a matrix times a vector, , and every transformation in that form is linear.        "
},
{
  "id": "prac-4-1-standard",
  "level": "2",
  "url": "practice-4-1.html#prac-4-1-standard",
  "type": "Exercise",
  "number": "4.1.4.1",
  "title": "Finding the Standard Matrix from a Formula.",
  "body": " Finding the Standard Matrix from a Formula   Suppose     State the domain and codomain of .  The input has components, and the output has . So the domain is , and the codomain is .    Find the standard matrix by plugging in and .   These are the columns, so the standard matrix is .    Find the standard matrix in another way: split up the terms with and the terms with .   We get the same matrix!   "
},
{
  "id": "prac-4-1-linear",
  "level": "2",
  "url": "practice-4-1.html#prac-4-1-linear",
  "type": "Exercise",
  "number": "4.1.4.2",
  "title": "Using Linearity.",
  "body": " Using Linearity   Let be a linear transformation with and .    Find .     Find .   Notice that we never had to know what and are!   "
},
{
  "id": "prac-4-1-check",
  "level": "2",
  "url": "practice-4-1.html#prac-4-1-check",
  "type": "Exercise",
  "number": "4.1.4.3",
  "title": "Is It Linear?",
  "body": " Is It Linear?   Determine whether each transformation is linear.     Not linear. , which is not the zero vector.     Linear! We can write it as a matrix times a vector, , and every transformation in that form is linear.   "
},
{
  "id": "homework-4-1",
  "level": "1",
  "url": "homework-4-1.html",
  "type": "Exercises",
  "number": "4.1.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Images Under a Transformation   Let , and define by .    Find .     Find . Then describe in words what does to a vector.  . It scales every vector by .     Domain and Codomain   Let .    Suppose is a matrix. What are the domain and codomain of ?  The domain is , and the codomain is .    Suppose . What size is ?      Using Linearity   Let be a linear transformation with and . Find , , and .   , , and    Finding an Output from Three Others   [C] Let be a linear transformation such that Find . You have the option to use a computer to reduce a matrix, but make sure to reference what you used.      The Standard Matrix   Each transformation below is linear.    Suppose , where and . Find the standard matrix of . Then use it to compute .  The standard matrix is , and .    Find the standard matrix of .      True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    If is a linear transformation, then for all vectors and all scalars .  True    If , then has to be linear.  False    The transformation is linear.  False        "
},
{
  "id": "hw-4-1-images",
  "level": "2",
  "url": "homework-4-1.html#hw-4-1-images",
  "type": "Exercise",
  "number": "4.1.5.1",
  "title": "Images Under a Transformation.",
  "body": " Images Under a Transformation   Let , and define by .    Find .     Find . Then describe in words what does to a vector.  . It scales every vector by .   "
},
{
  "id": "hw-4-1-sizes",
  "level": "2",
  "url": "homework-4-1.html#hw-4-1-sizes",
  "type": "Exercise",
  "number": "4.1.5.2",
  "title": "Domain and Codomain.",
  "body": " Domain and Codomain   Let .    Suppose is a matrix. What are the domain and codomain of ?  The domain is , and the codomain is .    Suppose . What size is ?    "
},
{
  "id": "hw-4-1-linear-uv",
  "level": "2",
  "url": "homework-4-1.html#hw-4-1-linear-uv",
  "type": "Exercise",
  "number": "4.1.5.3",
  "title": "Using Linearity.",
  "body": " Using Linearity   Let be a linear transformation with and . Find , , and .   , , and  "
},
{
  "id": "hw-4-1-three-vectors",
  "level": "2",
  "url": "homework-4-1.html#hw-4-1-three-vectors",
  "type": "Exercise",
  "number": "4.1.5.4",
  "title": "Finding an Output from Three Others.",
  "body": " Finding an Output from Three Others   [C] Let be a linear transformation such that Find . You have the option to use a computer to reduce a matrix, but make sure to reference what you used.    "
},
{
  "id": "hw-4-1-standard",
  "level": "2",
  "url": "homework-4-1.html#hw-4-1-standard",
  "type": "Exercise",
  "number": "4.1.5.5",
  "title": "The Standard Matrix.",
  "body": " The Standard Matrix   Each transformation below is linear.    Suppose , where and . Find the standard matrix of . Then use it to compute .  The standard matrix is , and .    Find the standard matrix of .    "
},
{
  "id": "hw-4-1-true-false",
  "level": "2",
  "url": "homework-4-1.html#hw-4-1-true-false",
  "type": "Exercise",
  "number": "4.1.5.6",
  "title": "True or False.",
  "body": " True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    If is a linear transformation, then for all vectors and all scalars .  True    If , then has to be linear.  False    The transformation is linear.  False   "
},
{
  "id": "subsec-stretches-shears",
  "level": "1",
  "url": "subsec-stretches-shears.html",
  "type": "Subsection",
  "number": "4.2.1",
  "title": "Geometric Transformations: Stretches and Shears",
  "body": " Geometric Transformations: Stretches and Shears  Now we get to be visual! We look at linear transformations from to . The trick is to watch what happens to the unit square , which is the square with sides and .    Watch this first. The notes from the video are typed up below.      A Horizontal Stretch   Consider the transformation where .    Where do and go?  These are just the columns of ! So and .    What happens to the unit square?   gets twice as long, and stays the same. So the unit square is stretched horizontally by .   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: a rectangle with sides T(e1) = (2, 0) and T(e2) = (0, 1).     What does do to any vector ?   The -component gets scaled by , and the -component stays the same.    Why do we only look at the unit square? Linear transformations are really well-behaved! If you understand what happens to the unit square, you basically understand what happens to everything.   Stretches and Shrinks  Let . is a horizontal stretch if , and a horizontal shrink if . is a vertical stretch if , and a vertical shrink if .    Look at how the multiplication works. In , the lines up with the , and the zeros get rid of everything else.  You might also see these called expansions and contractions.   A Horizontal Shear   Consider the transformation where .    Where do and go?  Look at the columns: stays the same, but .    What happens to the unit square?  The bottom stays where it is, and the top slides over to the right. The square becomes a parallelogram!   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: a parallelogram with sides T(e1) = (1, 0) and T(e2) = (2, 1).     How do we know that the other two sides line up to make a parallelogram?  Linear transformations keep parallel lines parallel! A line looks like , and So the line in the direction of becomes a line in the direction of , no matter what is.     Shears   is a horizontal shear . The vector stays the same. is a vertical shear . The vector stays the same.    A shear matrix is almost the identity matrix, except for the in the corner. Shears are probably the least intuitive of all of these, so it's okay if they seem a little funky!  Here is the vertical shear with . This time, stays the same, and goes to .   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: a parallelogram with sides T(e1) = (1, 2) and T(e2) = (0, 1).    Try it! Pick a transformation and move the slider. The dashed square is the original unit square. Watch how the columns of match where and end up! What happens to a shear when is negative? (The reflections, projections, and rotations are on the next page.)     Summary of Main Ideas    The columns of tell you where and go, and that tells you what happens to the unit square.  A stretch or shrink scales one component.  A shear slants the square, and keeps one of the sides in place.  Linear transformations keep parallel lines parallel.       "
},
{
  "id": "video-subsec-stretches-shears",
  "level": "2",
  "url": "subsec-stretches-shears.html#video-subsec-stretches-shears",
  "type": "Figure",
  "number": "4.2.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-horizontal-stretch",
  "level": "2",
  "url": "subsec-stretches-shears.html#ex-horizontal-stretch",
  "type": "Example",
  "number": "4.2.2",
  "title": "A Horizontal Stretch.",
  "body": " A Horizontal Stretch   Consider the transformation where .    Where do and go?  These are just the columns of ! So and .    What happens to the unit square?   gets twice as long, and stays the same. So the unit square is stretched horizontally by .   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: a rectangle with sides T(e1) = (2, 0) and T(e2) = (0, 1).     What does do to any vector ?   The -component gets scaled by , and the -component stays the same.   "
},
{
  "id": "fact-stretches",
  "level": "2",
  "url": "subsec-stretches-shears.html#fact-stretches",
  "type": "Fact",
  "number": "4.2.3",
  "title": "Stretches and Shrinks.",
  "body": " Stretches and Shrinks  Let . is a horizontal stretch if , and a horizontal shrink if . is a vertical stretch if , and a vertical shrink if .   "
},
{
  "id": "ex-horizontal-shear",
  "level": "2",
  "url": "subsec-stretches-shears.html#ex-horizontal-shear",
  "type": "Example",
  "number": "4.2.4",
  "title": "A Horizontal Shear.",
  "body": " A Horizontal Shear   Consider the transformation where .    Where do and go?  Look at the columns: stays the same, but .    What happens to the unit square?  The bottom stays where it is, and the top slides over to the right. The square becomes a parallelogram!   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: a parallelogram with sides T(e1) = (1, 0) and T(e2) = (2, 1).     How do we know that the other two sides line up to make a parallelogram?  Linear transformations keep parallel lines parallel! A line looks like , and So the line in the direction of becomes a line in the direction of , no matter what is.   "
},
{
  "id": "fact-shears",
  "level": "2",
  "url": "subsec-stretches-shears.html#fact-shears",
  "type": "Fact",
  "number": "4.2.5",
  "title": "Shears.",
  "body": " Shears   is a horizontal shear . The vector stays the same. is a vertical shear . The vector stays the same.   "
},
{
  "id": "subsec-reflections-rotations",
  "level": "1",
  "url": "subsec-reflections-rotations.html",
  "type": "Subsection",
  "number": "4.2.2",
  "title": "Geometric Transformations: Reflections, Projections, and Rotations",
  "body": " Geometric Transformations: Reflections, Projections, and Rotations  We continue with three more types of geometric transformations. Once again, figure out where and go, and you'll see what's happening!    Watch this first. The notes from the video are typed up below.      A Reflection   Consider the transformation where .    What happens to the unit square?  The columns say that and . So the square flips over to the other side of the -axis.   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: a square on the left side of the y-axis with sides T(e1) = (-1, 0) and T(e2) = (0, 1).     What does do to any vector ?   The -component changes sign, so reflects vectors over the -axis.     Reflections   is a reflection over the -axis . is a reflection over the -axis .    You can reflect over other lines too, but we're just going to focus on these two.   Two graphs. On the left, a vector v and its mirror image T(v) on the other side of the y-axis. On the right, the same vector v and its mirror image T(v) on the other side of the x-axis.    It Feels Backwards!  Reflecting over the -axis changes the -component, and reflecting over the -axis changes the -component. If you're not sure, draw a quick picture!    A Projection   Consider the transformation where .    What happens to the unit square?  Now stays the same, but . So the whole square gets flattened onto the -axis!   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: only a line segment along the x-axis from the origin to T(e1) = (1, 0). T(e2) is the origin.     What does do to any vector ?   It keeps the -component and gets rid of the -component.     Projections   is a projection onto the -axis . is a projection onto the -axis .    Just like with reflections, you can project onto other lines too. We'll focus on these two for now.   Two graphs. On the left, a vector v drops straight down to T(v) on the x-axis. On the right, the same vector v moves straight over to T(v) on the y-axis.   Last, we have rotations. We use radians for the angle, just like in calculus.   Counterclockwise Rotation  The transformation that rotates vectors counterclockwise by the angle has the standard matrix     A vector x and its image T(x), which has the same length but is rotated counterclockwise by the angle theta.    Where Does This Matrix Come From?   Use the unit circle to figure out where and go when you rotate them counterclockwise by .    Rotating by lands on the point of the unit circle at the angle , which is . That's the first column!  The vector is always a quarter turn ahead of . A quarter turn takes to , so lands on . That's the second column!     Using a Rotation   Let be the linear transformation that rotates vectors counterclockwise by .    Step 1: Find the matrix  Find the standard matrix.  We know and , so     Step 2: Use it  Compute .       You can see all of these in the interactive on the last page, .   Geometric Transformations of the Plane   Transformation Standard matrix  Horizontal stretch or shrink  Vertical stretch or shrink  Horizontal shear  Vertical shear  Reflection over the -axis  Reflection over the -axis  Projection onto the -axis  Projection onto the -axis  Counterclockwise rotation by      Summary of Main Ideas    A reflection changes the sign of one component.  A projection turns one component into .  The rotation formula is for counterclockwise rotations. For a clockwise rotation, use a negative angle.  You don't have to memorize every matrix. If you know where and go, you can build it yourself!       "
},
{
  "id": "video-subsec-reflections-rotations",
  "level": "2",
  "url": "subsec-reflections-rotations.html#video-subsec-reflections-rotations",
  "type": "Figure",
  "number": "4.2.6",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-reflection",
  "level": "2",
  "url": "subsec-reflections-rotations.html#ex-reflection",
  "type": "Example",
  "number": "4.2.7",
  "title": "A Reflection.",
  "body": " A Reflection   Consider the transformation where .    What happens to the unit square?  The columns say that and . So the square flips over to the other side of the -axis.   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: a square on the left side of the y-axis with sides T(e1) = (-1, 0) and T(e2) = (0, 1).     What does do to any vector ?   The -component changes sign, so reflects vectors over the -axis.   "
},
{
  "id": "fact-reflections",
  "level": "2",
  "url": "subsec-reflections-rotations.html#fact-reflections",
  "type": "Fact",
  "number": "4.2.8",
  "title": "Reflections.",
  "body": " Reflections   is a reflection over the -axis . is a reflection over the -axis .   "
},
{
  "id": "warn-reflection-axis",
  "level": "2",
  "url": "subsec-reflections-rotations.html#warn-reflection-axis",
  "type": "Remark",
  "number": "4.2.9",
  "title": "It Feels Backwards!",
  "body": " It Feels Backwards!  Reflecting over the -axis changes the -component, and reflecting over the -axis changes the -component. If you're not sure, draw a quick picture!  "
},
{
  "id": "ex-projection",
  "level": "2",
  "url": "subsec-reflections-rotations.html#ex-projection",
  "type": "Example",
  "number": "4.2.10",
  "title": "A Projection.",
  "body": " A Projection   Consider the transformation where .    What happens to the unit square?  Now stays the same, but . So the whole square gets flattened onto the -axis!   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: only a line segment along the x-axis from the origin to T(e1) = (1, 0). T(e2) is the origin.     What does do to any vector ?   It keeps the -component and gets rid of the -component.   "
},
{
  "id": "fact-projections",
  "level": "2",
  "url": "subsec-reflections-rotations.html#fact-projections",
  "type": "Fact",
  "number": "4.2.11",
  "title": "Projections.",
  "body": " Projections   is a projection onto the -axis . is a projection onto the -axis .   "
},
{
  "id": "fact-rotation",
  "level": "2",
  "url": "subsec-reflections-rotations.html#fact-rotation",
  "type": "Fact",
  "number": "4.2.12",
  "title": "Counterclockwise Rotation.",
  "body": " Counterclockwise Rotation  The transformation that rotates vectors counterclockwise by the angle has the standard matrix   "
},
{
  "id": "ex-why-rotation",
  "level": "2",
  "url": "subsec-reflections-rotations.html#ex-why-rotation",
  "type": "Example",
  "number": "4.2.13",
  "title": "Where Does This Matrix Come From?",
  "body": " Where Does This Matrix Come From?   Use the unit circle to figure out where and go when you rotate them counterclockwise by .    Rotating by lands on the point of the unit circle at the angle , which is . That's the first column!  The vector is always a quarter turn ahead of . A quarter turn takes to , so lands on . That's the second column!   "
},
{
  "id": "ex-rotation",
  "level": "2",
  "url": "subsec-reflections-rotations.html#ex-rotation",
  "type": "Example",
  "number": "4.2.14",
  "title": "Using a Rotation.",
  "body": " Using a Rotation   Let be the linear transformation that rotates vectors counterclockwise by .    Step 1: Find the matrix  Find the standard matrix.  We know and , so     Step 2: Use it  Compute .      "
},
{
  "id": "table-geometric",
  "level": "2",
  "url": "subsec-reflections-rotations.html#table-geometric",
  "type": "Table",
  "number": "4.2.15",
  "title": "Geometric Transformations of the Plane",
  "body": " Geometric Transformations of the Plane   Transformation Standard matrix  Horizontal stretch or shrink  Vertical stretch or shrink  Horizontal shear  Vertical shear  Reflection over the -axis  Reflection over the -axis  Projection onto the -axis  Projection onto the -axis  Counterclockwise rotation by   "
},
{
  "id": "subsec-composition",
  "level": "1",
  "url": "subsec-composition.html",
  "type": "Subsection",
  "number": "4.2.3",
  "title": "Composition of Geometric Transformations",
  "body": " Composition of Geometric Transformations  What if we do one transformation, and then another? This is called a composition. We see that the order matters!    Watch this first. The notes from the video are typed up below.      Rotate First, Then Reflect   Suppose . First rotate the vector counterclockwise by , and then reflect the vector over the -axis.    Step 1: Rotate  Rotate counterclockwise by . Call the answer .  Since and ,     Step 2: Reflect  Now reflect over the -axis. Call the answer .   Make sure to use here, not the original !     Reflect First, Then Rotate   Now switch the order. Suppose . First reflect the vector over the -axis, and then rotate the vector counterclockwise by . Do you think you'll get the same answer?    Step 1: Reflect  Reflect over the -axis.     Step 2: Rotate  Rotate counterclockwise by .     We did the same two transformations to the same vector, but we got the first time and the second time.   Two graphs of the vector v = (1, 2). On the left, v is rotated to v1 = (-2, 1), and then reflected to v2 = (-2, -1). On the right, v is reflected to v1 = (1, -2), and then rotated to v2 = (2, 1).    Order Matters!  When you do one transformation after another, the order matters! Read the problem carefully to see which one comes first.   If you want to see these transformations move, 3Blue1Brown has a great video on linear transformations and matrices . It's optional, but it's really worth watching!    Summary of Main Ideas    To do two transformations, do the first one, and then use that answer in the second one.  If you switch the order, you usually get a different answer.  The composition of two linear transformations is also linear, so it has its own standard matrix. You can find it by figuring out where and end up!       "
},
{
  "id": "video-subsec-composition",
  "level": "2",
  "url": "subsec-composition.html#video-subsec-composition",
  "type": "Figure",
  "number": "4.2.16",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-rotate-reflect",
  "level": "2",
  "url": "subsec-composition.html#ex-rotate-reflect",
  "type": "Example",
  "number": "4.2.17",
  "title": "Rotate First, Then Reflect.",
  "body": " Rotate First, Then Reflect   Suppose . First rotate the vector counterclockwise by , and then reflect the vector over the -axis.    Step 1: Rotate  Rotate counterclockwise by . Call the answer .  Since and ,     Step 2: Reflect  Now reflect over the -axis. Call the answer .   Make sure to use here, not the original !   "
},
{
  "id": "ex-reflect-rotate",
  "level": "2",
  "url": "subsec-composition.html#ex-reflect-rotate",
  "type": "Example",
  "number": "4.2.18",
  "title": "Reflect First, Then Rotate.",
  "body": " Reflect First, Then Rotate   Now switch the order. Suppose . First reflect the vector over the -axis, and then rotate the vector counterclockwise by . Do you think you'll get the same answer?    Step 1: Reflect  Reflect over the -axis.     Step 2: Rotate  Rotate counterclockwise by .    "
},
{
  "id": "warn-order-matters",
  "level": "2",
  "url": "subsec-composition.html#warn-order-matters",
  "type": "Warning",
  "number": "4.2.19",
  "title": "Order Matters!",
  "body": " Order Matters!  When you do one transformation after another, the order matters! Read the problem carefully to see which one comes first.  "
},
{
  "id": "practice-4-2",
  "level": "1",
  "url": "practice-4-2.html",
  "type": "Exercises",
  "number": "4.2.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Rotate, Then Project   Let be the linear transformation that first rotates vectors counterclockwise by , and then projects onto the -axis.    Step 1: The two matrices  Write down the matrix for each step.  Since and , the rotation is . The projection onto the -axis is .    Step 2: Follow the standard basis vectors  Where does end up? Where does end up?  Do the rotation first, and then project the answer.  rotates to , which projects to .  rotates to , which projects to .      Step 3: Build the matrix and use it  Find the standard matrix of , and use it to compute .  Put the images in the columns: Then      Reflect, Then Scale   Find the standard matrix of the linear transformation that first reflects vectors over the -axis, and then scales horizontally by .    The reflection is , and the scaling is .  reflects to (it stays the same), which scales to .  reflects to , which scales to .  So the standard matrix is .     Describe It!   Suppose . Describe how acts on any vector in .    See what happens to a general vector: The -component stays the same. The -component gets scaled by , and it also changes sign. So first stretches vectors horizontally by , and then reflects them over the -axis.        "
},
{
  "id": "prac-4-2-rotate-project",
  "level": "2",
  "url": "practice-4-2.html#prac-4-2-rotate-project",
  "type": "Exercise",
  "number": "4.2.4.1",
  "title": "Rotate, Then Project.",
  "body": " Rotate, Then Project   Let be the linear transformation that first rotates vectors counterclockwise by , and then projects onto the -axis.    Step 1: The two matrices  Write down the matrix for each step.  Since and , the rotation is . The projection onto the -axis is .    Step 2: Follow the standard basis vectors  Where does end up? Where does end up?  Do the rotation first, and then project the answer.  rotates to , which projects to .  rotates to , which projects to .      Step 3: Build the matrix and use it  Find the standard matrix of , and use it to compute .  Put the images in the columns: Then    "
},
{
  "id": "prac-4-2-reflect-scale",
  "level": "2",
  "url": "practice-4-2.html#prac-4-2-reflect-scale",
  "type": "Exercise",
  "number": "4.2.4.2",
  "title": "Reflect, Then Scale.",
  "body": " Reflect, Then Scale   Find the standard matrix of the linear transformation that first reflects vectors over the -axis, and then scales horizontally by .    The reflection is , and the scaling is .  reflects to (it stays the same), which scales to .  reflects to , which scales to .  So the standard matrix is .   "
},
{
  "id": "prac-4-2-describe",
  "level": "2",
  "url": "practice-4-2.html#prac-4-2-describe",
  "type": "Exercise",
  "number": "4.2.4.3",
  "title": "Describe It!",
  "body": " Describe It!   Suppose . Describe how acts on any vector in .    See what happens to a general vector: The -component stays the same. The -component gets scaled by , and it also changes sign. So first stretches vectors horizontally by , and then reflects them over the -axis.   "
},
{
  "id": "homework-4-2",
  "level": "1",
  "url": "homework-4-2.html",
  "type": "Exercises",
  "number": "4.2.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Reflect, Then Project   Let be the linear transformation that first reflects vectors over the -axis, and then projects onto the -axis. (Hint: first figure out and . You can follow where the vectors go with a picture, or you can use matrix-vector products.)    Find the standard matrix of .     Use the standard matrix to compute .      Describe the Transformation   Describe how each transformation acts on any vector in . For example, an answer could look like first reflects vectors over the -axis, and then projects onto the -axis.      stretches vectors horizontally by and vertically by .     rotates vectors counterclockwise by .     stretches vectors horizontally by , and then projects onto the -axis. (The other order works here too!)        "
},
{
  "id": "hw-4-2-reflect-project",
  "level": "2",
  "url": "homework-4-2.html#hw-4-2-reflect-project",
  "type": "Exercise",
  "number": "4.2.5.1",
  "title": "Reflect, Then Project.",
  "body": " Reflect, Then Project   Let be the linear transformation that first reflects vectors over the -axis, and then projects onto the -axis. (Hint: first figure out and . You can follow where the vectors go with a picture, or you can use matrix-vector products.)    Find the standard matrix of .     Use the standard matrix to compute .    "
},
{
  "id": "hw-4-2-describe",
  "level": "2",
  "url": "homework-4-2.html#hw-4-2-describe",
  "type": "Exercise",
  "number": "4.2.5.2",
  "title": "Describe the Transformation.",
  "body": " Describe the Transformation   Describe how each transformation acts on any vector in . For example, an answer could look like first reflects vectors over the -axis, and then projects onto the -axis.      stretches vectors horizontally by and vertically by .     rotates vectors counterclockwise by .     stretches vectors horizontally by , and then projects onto the -axis. (The other order works here too!)   "
},
{
  "id": "subsec-lt-rank-nullity",
  "level": "1",
  "url": "subsec-lt-rank-nullity.html",
  "type": "Subsection",
  "number": "4.3.1",
  "title": "Rank and Nullity of a Linear Transformation",
  "body": " Rank and Nullity of a Linear Transformation  We already know about the rank and nullity of a matrix. Now we see what they mean for a linear transformation, and we get to be visual about it!    Watch this first. The notes from the video are typed up below.     Suppose , where is an matrix. In the equation , the vector is the input, and is the output. The input has components, so the domain is . The output has components, so the codomain is . The range is all of the outputs you can get. That is every where has a solution, which is the column space of ! Notice how the and swap around: an matrix goes with .   Rank and Nullity of a Linear Transformation  Suppose . The rank of is the dimension of its range. This is equal to the rank of . The null space of is the set of all vectors so that . This is equal to the null space of . The nullity of is the dimension of its null space. This is equal to the nullity of .   You can think of the null space as everything that collapses to the zero vector. Notice that they live in different places! The null space lives in the domain , and the range lives in the codomain .  In each example, we find the rank and nullity in two ways. The fun way is to picture what is happening, and the boring way is to use the matrix. Try the fun way first!   Projecting onto the x-Axis    projects vectors onto the -axis. Find the rank and nullity.    The fun way  What does the range look like? What gets sent to the zero vector?   Everything lands on the -axis, so the range is a line. The rank is . Everything on the -axis gets sent to , so the null space is a line. The nullity is .    Two graphs. In the domain, the y-axis is highlighted as the null space. In the codomain, the x-axis is highlighted as the range, and the whole null space goes to the origin.     The boring way  Use the matrix.   There is pivot, so the rank is . There is pivot-free column, so the nullity is .     Scaling Vertically    scales vectors vertically by a factor of . Find the rank and nullity.    The fun way  What does the range look like? What gets sent to the zero vector?   If you stretch the whole plane, you still have the whole plane! The range is , so the rank is . The only vector that gets sent to is itself. If a vector ends up at the origin after you scale it by , then it had to start there! That is just a point, so the nullity is .     The boring way  Use the matrix.   There are pivots, so the rank is . There are no pivot-free columns, so the nullity is .     From Three Dimensions to Two    is given by , where . Find the rank and nullity.    The fun way  First figure out what does to . Then picture it!   It just forgets about . You can think of it as squishing everything in down onto the -plane. You can get any vector in this way, so the range is . The rank is . Everything on the -axis gets sent to . For example, . The null space is a line, so the nullity is .     The boring way  Use the matrix.   There are pivots, so the rank is . There is pivot-free column, so the nullity is .      Summary of Main Ideas    If is , then goes from to .  The range is the column space, and the rank is its dimension.  The null space is everything that gets sent to the zero vector, and the nullity is its dimension.       "
},
{
  "id": "video-subsec-lt-rank-nullity",
  "level": "2",
  "url": "subsec-lt-rank-nullity.html#video-subsec-lt-rank-nullity",
  "type": "Figure",
  "number": "4.3.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-lt-rank",
  "level": "2",
  "url": "subsec-lt-rank-nullity.html#def-lt-rank",
  "type": "Definition",
  "number": "4.3.2",
  "title": "Rank and Nullity of a Linear Transformation.",
  "body": " Rank and Nullity of a Linear Transformation  Suppose . The rank of is the dimension of its range. This is equal to the rank of . The null space of is the set of all vectors so that . This is equal to the null space of . The nullity of is the dimension of its null space. This is equal to the nullity of .  "
},
{
  "id": "ex-rank-projection",
  "level": "2",
  "url": "subsec-lt-rank-nullity.html#ex-rank-projection",
  "type": "Example",
  "number": "4.3.3",
  "title": "Projecting onto the x-Axis.",
  "body": " Projecting onto the x-Axis    projects vectors onto the -axis. Find the rank and nullity.    The fun way  What does the range look like? What gets sent to the zero vector?   Everything lands on the -axis, so the range is a line. The rank is . Everything on the -axis gets sent to , so the null space is a line. The nullity is .    Two graphs. In the domain, the y-axis is highlighted as the null space. In the codomain, the x-axis is highlighted as the range, and the whole null space goes to the origin.     The boring way  Use the matrix.   There is pivot, so the rank is . There is pivot-free column, so the nullity is .   "
},
{
  "id": "ex-rank-vertical-scale",
  "level": "2",
  "url": "subsec-lt-rank-nullity.html#ex-rank-vertical-scale",
  "type": "Example",
  "number": "4.3.4",
  "title": "Scaling Vertically.",
  "body": " Scaling Vertically    scales vectors vertically by a factor of . Find the rank and nullity.    The fun way  What does the range look like? What gets sent to the zero vector?   If you stretch the whole plane, you still have the whole plane! The range is , so the rank is . The only vector that gets sent to is itself. If a vector ends up at the origin after you scale it by , then it had to start there! That is just a point, so the nullity is .     The boring way  Use the matrix.   There are pivots, so the rank is . There are no pivot-free columns, so the nullity is .   "
},
{
  "id": "ex-rank-r3-r2",
  "level": "2",
  "url": "subsec-lt-rank-nullity.html#ex-rank-r3-r2",
  "type": "Example",
  "number": "4.3.5",
  "title": "From Three Dimensions to Two.",
  "body": " From Three Dimensions to Two    is given by , where . Find the rank and nullity.    The fun way  First figure out what does to . Then picture it!   It just forgets about . You can think of it as squishing everything in down onto the -plane. You can get any vector in this way, so the range is . The rank is . Everything on the -axis gets sent to . For example, . The null space is a line, so the nullity is .     The boring way  Use the matrix.   There are pivots, so the rank is . There is pivot-free column, so the nullity is .   "
},
{
  "id": "subsec-onto-one-to-one",
  "level": "1",
  "url": "subsec-onto-one-to-one.html",
  "type": "Subsection",
  "number": "4.3.2",
  "title": "Onto and One-to-One Transformations",
  "body": " Onto and One-to-One Transformations  Does a transformation hit everything in the codomain? Do two different inputs ever get sent to the same output? These two questions are what onto and one-to-one are about.    Watch this first. The notes from the video are typed up below.      Onto  A transformation is onto if for each in , there is an in where .   Another way to say this is that the range is equal to the codomain . Everything in the codomain gets mapped to, so the range fills up the whole thing! For a linear transformation, that means the rank is .   Is It Onto?   These are two transformations from the last page. Is each one onto?    where  Yes, it's onto! We saw that the range is all of , which is the whole codomain. The rank is .    projects vectors onto the -axis  Not onto. The range is only a line, but the codomain is all of . There are things in the codomain that are not mapped to, like .     One-to-One  A transformation is one-to-one if for each in , there is at most one  in so that .   So if there is a solution to , then it is unique. In other words, each output has a unique input . If you take two different vectors and , then and have to be different too.   A diagram with two ovals, the domain and the codomain. Two different vectors u and v in the domain go to two different vectors T(u) and T(v) in the codomain.    Is It One-to-One?   Is each transformation one-to-one?    scales vectors vertically by a factor of  Yes, it's one-to-one! For example, think about the output . The only vector that gets sent there is . There is a unique input for that output, and the same thing happens for every other output.    where  Not one-to-one. Everything on the -axis gets sent to the origin! So the output has infinitely many inputs.     They are Different Things!  A transformation can be onto, one-to-one, both, or neither. The last example, from to , is onto but not one-to-one! So you always have to check them separately.     Summary of Main Ideas    Onto means that the range fills up the whole codomain.  One-to-one means that each output has a unique input.  You have to check them separately, because one can be true without the other.       "
},
{
  "id": "video-subsec-onto-one-to-one",
  "level": "2",
  "url": "subsec-onto-one-to-one.html#video-subsec-onto-one-to-one",
  "type": "Figure",
  "number": "4.3.6",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-onto",
  "level": "2",
  "url": "subsec-onto-one-to-one.html#def-onto",
  "type": "Definition",
  "number": "4.3.7",
  "title": "Onto.",
  "body": " Onto  A transformation is onto if for each in , there is an in where .  "
},
{
  "id": "ex-onto",
  "level": "2",
  "url": "subsec-onto-one-to-one.html#ex-onto",
  "type": "Example",
  "number": "4.3.8",
  "title": "Is It Onto?",
  "body": " Is It Onto?   These are two transformations from the last page. Is each one onto?    where  Yes, it's onto! We saw that the range is all of , which is the whole codomain. The rank is .    projects vectors onto the -axis  Not onto. The range is only a line, but the codomain is all of . There are things in the codomain that are not mapped to, like .   "
},
{
  "id": "def-one-to-one",
  "level": "2",
  "url": "subsec-onto-one-to-one.html#def-one-to-one",
  "type": "Definition",
  "number": "4.3.9",
  "title": "One-to-One.",
  "body": " One-to-One  A transformation is one-to-one if for each in , there is at most one  in so that .  "
},
{
  "id": "ex-one-to-one",
  "level": "2",
  "url": "subsec-onto-one-to-one.html#ex-one-to-one",
  "type": "Example",
  "number": "4.3.10",
  "title": "Is It One-to-One?",
  "body": " Is It One-to-One?   Is each transformation one-to-one?    scales vectors vertically by a factor of  Yes, it's one-to-one! For example, think about the output . The only vector that gets sent there is . There is a unique input for that output, and the same thing happens for every other output.    where  Not one-to-one. Everything on the -axis gets sent to the origin! So the output has infinitely many inputs.   "
},
{
  "id": "warn-onto-vs-one-to-one",
  "level": "2",
  "url": "subsec-onto-one-to-one.html#warn-onto-vs-one-to-one",
  "type": "Remark",
  "number": "4.3.11",
  "title": "They are Different Things!",
  "body": " They are Different Things!  A transformation can be onto, one-to-one, both, or neither. The last example, from to , is onto but not one-to-one! So you always have to check them separately.  "
},
{
  "id": "subsec-determining-onto",
  "level": "1",
  "url": "subsec-determining-onto.html",
  "type": "Subsection",
  "number": "4.3.3",
  "title": "Determining Onto and One-to-One with Rank and Nullity",
  "body": " Determining Onto and One-to-One with Rank and Nullity  We don't have to picture every transformation. If we know the rank and nullity, then we can quickly figure out if a linear transformation is onto, one-to-one, both, or neither!    Watch this first. The notes from the video are typed up below.      Video correction: At 4:25, the matrix is not in echelon form yet. It needs one more row operation, . The rank is still , so the answers don't change.   Onto Criterion  A linear transformation is onto when the rank of equals .   Why? Onto means that the range fills up all of , so its dimension has to be .   One-to-One Criterion  A linear transformation is one-to-one when the nullity of equals . By the rank-nullity theorem, this is equivalent to the rank of being .   Where does the rank of come from? The rank-nullity theorem says that . So if the nullity is , the rank has to be .   Why is Nullity 0 Enough?   If the nullity is , then is the only vector that gets sent to . Why does this mean that every output has a unique input? (Hint: think about what the solution set to looks like.)    If is consistent, then its solution set is a translation of the null space of . If the null space is just a point, then the solution set is just a point too! So there is only one solution, which means that there is only one input for the output .     Onto, One-to-One, Both, or Neither?   For each matrix, determine whether is onto and\/or one-to-one.     The matrix is , so . Get it into echelon form: Using :  The rank is , which is the dimension of the codomain . So it is onto . There is pivot-free column, so the nullity is . So it is not one-to-one . (You could also say that the rank is not .)      The matrix is , so . Get it into echelon form: Using :  The rank is , but the codomain is . So it is not onto . There are no pivot-free columns, so the nullity is . So it is one-to-one .      The matrix is , so . Get it into echelon form: Using : The rank is and the nullity is . So it is onto and one-to-one !    Look back at the rank in all three examples:  In the first one, the rank matched the dimension of the codomain, but not the domain. It was only onto.  In the second one, the rank matched the dimension of the domain, but not the codomain. It was only one-to-one.  In the last one, it matched both. So it was both!    This isn't really a whole new thing to memorize! It's the same rule we used in . Onto compares the rank to the number of rows , and one-to-one compares the rank to the number of columns .   Suppose , so is   Onto One-to-one  Rank (a pivot in every row) (a pivot in every column)  What it means The range is all of Only collapses to  Always consistent Never more than one solution      Summary of Main Ideas    is onto when the rank is , the dimension of the codomain.  is one-to-one when the nullity is , or when the rank is , the dimension of the domain.  To check, get the standard matrix into echelon form and count the pivots!       "
},
{
  "id": "video-subsec-determining-onto",
  "level": "2",
  "url": "subsec-determining-onto.html#video-subsec-determining-onto",
  "type": "Figure",
  "number": "4.3.12",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-onto-criterion",
  "level": "2",
  "url": "subsec-determining-onto.html#thm-onto-criterion",
  "type": "Theorem",
  "number": "4.3.13",
  "title": "Onto Criterion.",
  "body": " Onto Criterion  A linear transformation is onto when the rank of equals .  "
},
{
  "id": "thm-one-to-one-criterion",
  "level": "2",
  "url": "subsec-determining-onto.html#thm-one-to-one-criterion",
  "type": "Theorem",
  "number": "4.3.14",
  "title": "One-to-One Criterion.",
  "body": " One-to-One Criterion  A linear transformation is one-to-one when the nullity of equals . By the rank-nullity theorem, this is equivalent to the rank of being .  "
},
{
  "id": "ex-why-one-to-one",
  "level": "2",
  "url": "subsec-determining-onto.html#ex-why-one-to-one",
  "type": "Example",
  "number": "4.3.15",
  "title": "Why is Nullity 0 Enough?",
  "body": " Why is Nullity 0 Enough?   If the nullity is , then is the only vector that gets sent to . Why does this mean that every output has a unique input? (Hint: think about what the solution set to looks like.)    If is consistent, then its solution set is a translation of the null space of . If the null space is just a point, then the solution set is just a point too! So there is only one solution, which means that there is only one input for the output .   "
},
{
  "id": "ex-determine-onto-one-to-one",
  "level": "2",
  "url": "subsec-determining-onto.html#ex-determine-onto-one-to-one",
  "type": "Example",
  "number": "4.3.16",
  "title": "Onto, One-to-One, Both, or Neither?",
  "body": " Onto, One-to-One, Both, or Neither?   For each matrix, determine whether is onto and\/or one-to-one.     The matrix is , so . Get it into echelon form: Using :  The rank is , which is the dimension of the codomain . So it is onto . There is pivot-free column, so the nullity is . So it is not one-to-one . (You could also say that the rank is not .)      The matrix is , so . Get it into echelon form: Using :  The rank is , but the codomain is . So it is not onto . There are no pivot-free columns, so the nullity is . So it is one-to-one .      The matrix is , so . Get it into echelon form: Using : The rank is and the nullity is . So it is onto and one-to-one !   "
},
{
  "id": "table-onto-one-to-one",
  "level": "2",
  "url": "subsec-determining-onto.html#table-onto-one-to-one",
  "type": "Table",
  "number": "4.3.17",
  "title": "Suppose <span class=\"process-math\">\\(T: \\R^n \\to \\R^m\\text{,}\\)<\/span> so <span class=\"process-math\">\\(A\\)<\/span> is <span class=\"process-math\">\\(m \\times n\\)<\/span>",
  "body": " Suppose , so is   Onto One-to-one  Rank (a pivot in every row) (a pivot in every column)  What it means The range is all of Only collapses to  Always consistent Never more than one solution   "
},
{
  "id": "practice-4-3",
  "level": "1",
  "url": "practice-4-3.html",
  "type": "Exercises",
  "number": "4.3.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Two Independent Columns   Suppose , where .    Determine the rank and nullity of .  The two columns are not multiples of each other, so they are linearly independent. The rank is . There are columns, so , and the nullity is .    Determine if is one-to-one and\/or onto.  The matrix is , so .  The rank is less than , so is not onto .  The nullity is , so is one-to-one .       A Redundant Column   Suppose , where .    Determine the rank and nullity of . (Hint: look for a relationship between the columns!)  The third column is the sum of the first two, so it is redundant. The first two are linearly independent. So the rank is , and means that the nullity is .    Determine if is one-to-one and\/or onto.  The matrix is , so .  The rank is less than , so is not onto .  The nullity is not , so is not one-to-one .          "
},
{
  "id": "prac-4-3-b",
  "level": "2",
  "url": "practice-4-3.html#prac-4-3-b",
  "type": "Exercise",
  "number": "4.3.4.1",
  "title": "Two Independent Columns.",
  "body": " Two Independent Columns   Suppose , where .    Determine the rank and nullity of .  The two columns are not multiples of each other, so they are linearly independent. The rank is . There are columns, so , and the nullity is .    Determine if is one-to-one and\/or onto.  The matrix is , so .  The rank is less than , so is not onto .  The nullity is , so is one-to-one .     "
},
{
  "id": "prac-4-3-c",
  "level": "2",
  "url": "practice-4-3.html#prac-4-3-c",
  "type": "Exercise",
  "number": "4.3.4.2",
  "title": "A Redundant Column.",
  "body": " A Redundant Column   Suppose , where .    Determine the rank and nullity of . (Hint: look for a relationship between the columns!)  The third column is the sum of the first two, so it is redundant. The first two are linearly independent. So the rank is , and means that the nullity is .    Determine if is one-to-one and\/or onto.  The matrix is , so .  The rank is less than , so is not onto .  The nullity is not , so is not one-to-one .     "
},
{
  "id": "homework-4-3",
  "level": "1",
  "url": "homework-4-3.html",
  "type": "Exercises",
  "number": "4.3.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Putting It All Together   For each linear transformation below, answer all of these questions: Find the standard matrix. State the domain and codomain. Identify the rank and nullity. Then give a geometric description of the range and the null space (a blank -dimensional space living in blank ). Determine if the transformation is one-to-one, onto, both, or neither. Make sure to use the rank and nullity to justify your answer.      The domain is , and the codomain is . The rank is , and the nullity is . The range is a plane living in . The null space is a point (the origin) living in . One-to-one, but not onto     The domain is , and the codomain is . The rank is , and the nullity is . The range is all of . The null space is a line living in . Onto, but not one-to-one     The domain and codomain are both . The rank is , and the nullity is . The range is all of . The null space is a point (the origin) living in . Both one-to-one and onto     True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    If is an matrix, then the range of is always all of .  False    If is linear, then cannot be one-to-one.  True    If is linear, then can be onto.  False        "
},
{
  "id": "hw-4-3-everything",
  "level": "2",
  "url": "homework-4-3.html#hw-4-3-everything",
  "type": "Exercise",
  "number": "4.3.5.1",
  "title": "Putting It All Together.",
  "body": " Putting It All Together   For each linear transformation below, answer all of these questions: Find the standard matrix. State the domain and codomain. Identify the rank and nullity. Then give a geometric description of the range and the null space (a blank -dimensional space living in blank ). Determine if the transformation is one-to-one, onto, both, or neither. Make sure to use the rank and nullity to justify your answer.      The domain is , and the codomain is . The rank is , and the nullity is . The range is a plane living in . The null space is a point (the origin) living in . One-to-one, but not onto     The domain is , and the codomain is . The rank is , and the nullity is . The range is all of . The null space is a line living in . Onto, but not one-to-one     The domain and codomain are both . The rank is , and the nullity is . The range is all of . The null space is a point (the origin) living in . Both one-to-one and onto   "
},
{
  "id": "hw-4-3-true-false",
  "level": "2",
  "url": "homework-4-3.html#hw-4-3-true-false",
  "type": "Exercise",
  "number": "4.3.5.2",
  "title": "True or False.",
  "body": " True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    If is an matrix, then the range of is always all of .  False    If is linear, then cannot be one-to-one.  True    If is linear, then can be onto.  False   "
},
{
  "id": "subsec-matrix-addition",
  "level": "1",
  "url": "subsec-matrix-addition.html",
  "type": "Subsection",
  "number": "5.1.1",
  "title": "Matrix Addition and Scalar Multiplication",
  "body": " Matrix Addition and Scalar Multiplication  We learn two simple operations with matrices: matrix addition and scalar multiplication. You just do them one component at a time, so everything works out nicely, just as you might expect.    Watch this first. The notes from the video are typed up below.      Matrix Addition  If and are matrices with the same size , then is the matrix you get by adding them component by component. That is, .    Adding Two Matrices   Compute .     That's all there is to it!     Scalar Multiplication  If is a scalar and is a matrix, then is the matrix you get by multiplying every component of by . That is, .    Multiplying by a Scalar   Compute .         Here are a few properties. To be honest, you'll do these pretty much automatically! In all of them, have the same size, are scalars, and is the zero matrix , which is the matrix with all zeros.   Properties of Addition and Scalar Multiplication   Property What it means  You can swap the order.  You can move the parentheses.  Adding the zero matrix does nothing.  You can distribute a scalar.  You can distribute a matrix over scalars.  You can multiply the scalars first.    It's still good to point these out when we first learn about the operations. Not everything is going to be this nice when we get to matrix multiplication!    Summary of Main Ideas    To add two matrices, add each component. They have to be the same size!  To multiply a matrix by a scalar, multiply every component by the scalar.  All of the properties you would expect are true.       "
},
{
  "id": "video-subsec-matrix-addition",
  "level": "2",
  "url": "subsec-matrix-addition.html#video-subsec-matrix-addition",
  "type": "Figure",
  "number": "5.1.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-matrix-addition",
  "level": "2",
  "url": "subsec-matrix-addition.html#def-matrix-addition",
  "type": "Definition",
  "number": "5.1.2",
  "title": "Matrix Addition.",
  "body": " Matrix Addition  If and are matrices with the same size , then is the matrix you get by adding them component by component. That is, .  "
},
{
  "id": "ex-matrix-addition",
  "level": "2",
  "url": "subsec-matrix-addition.html#ex-matrix-addition",
  "type": "Example",
  "number": "5.1.3",
  "title": "Adding Two Matrices.",
  "body": " Adding Two Matrices   Compute .     That's all there is to it!   "
},
{
  "id": "def-scalar-mult-matrix",
  "level": "2",
  "url": "subsec-matrix-addition.html#def-scalar-mult-matrix",
  "type": "Definition",
  "number": "5.1.4",
  "title": "Scalar Multiplication.",
  "body": " Scalar Multiplication  If is a scalar and is a matrix, then is the matrix you get by multiplying every component of by . That is, .  "
},
{
  "id": "ex-scalar-mult-matrix",
  "level": "2",
  "url": "subsec-matrix-addition.html#ex-scalar-mult-matrix",
  "type": "Example",
  "number": "5.1.5",
  "title": "Multiplying by a Scalar.",
  "body": " Multiplying by a Scalar   Compute .        "
},
{
  "id": "table-matrix-properties",
  "level": "2",
  "url": "subsec-matrix-addition.html#table-matrix-properties",
  "type": "Table",
  "number": "5.1.6",
  "title": "Properties of Addition and Scalar Multiplication",
  "body": " Properties of Addition and Scalar Multiplication   Property What it means  You can swap the order.  You can move the parentheses.  Adding the zero matrix does nothing.  You can distribute a scalar.  You can distribute a matrix over scalars.  You can multiply the scalars first.   "
},
{
  "id": "subsec-multiplication-composition",
  "level": "1",
  "url": "subsec-multiplication-composition.html",
  "type": "Subsection",
  "number": "5.1.2",
  "title": "Matrix Multiplication for Composition of Linear Transformations",
  "body": " Matrix Multiplication for Composition of Linear Transformations  Things get more interesting when you multiply two matrices together. The whole motivation for matrix multiplication is to find the standard matrix for a composition of transformations!    Watch this first. The notes from the video are typed up below.      Video correction: Around 3:48, the two matrices are written in the wrong order. It should be .  Suppose and . If we do first and then , we get the composition , . That just means . We know that a composition of linear transformations has a standard matrix. What is it?   The Matrix of a Composition   Let , which rotates vectors counterclockwise by . Let , which reflects vectors over the -axis. Find a matrix so that . That is, first rotate, and then reflect.    Step 1: The first column  Find .  Do first, and then use that answer in :     Step 2: The second column  Find .       Step 3: Put it together  What is the standard matrix ?  Put them in the columns:     We call this matrix the product  . So Look closely! We don't just multiply component by component, like we did with addition.   Read It from Right to Left!  In , the matrix on the right goes first. This is just like , where the inside function goes first. If you switch the order, you get , which is a different matrix! Rotating and then reflecting is not the same as reflecting and then rotating.   Now let's figure out what happens for any two matrices.   Finding a Formula   Suppose and are matrices, and let be the columns of . Find the columns of .    The first column of is . Simplify it.       The second column of is . Simplify it.        The Product of Matrices  Suppose and are matrices, and has columns . The product of with is the matrix It is defined so that .   What's nice is that we don't even have to talk about transformations when we compute a product. We can just multiply by each column of !  If you want to see this idea move, 3Blue1Brown has a great video on matrix multiplication as composition .    Summary of Main Ideas    is the standard matrix of , which does first and then .  The columns of are and , where are the columns of .  Don't just multiply component by component!       "
},
{
  "id": "video-subsec-multiplication-composition",
  "level": "2",
  "url": "subsec-multiplication-composition.html#video-subsec-multiplication-composition",
  "type": "Figure",
  "number": "5.1.7",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-composition-matrix",
  "level": "2",
  "url": "subsec-multiplication-composition.html#ex-composition-matrix",
  "type": "Example",
  "number": "5.1.8",
  "title": "The Matrix of a Composition.",
  "body": " The Matrix of a Composition   Let , which rotates vectors counterclockwise by . Let , which reflects vectors over the -axis. Find a matrix so that . That is, first rotate, and then reflect.    Step 1: The first column  Find .  Do first, and then use that answer in :     Step 2: The second column  Find .       Step 3: Put it together  What is the standard matrix ?  Put them in the columns:    "
},
{
  "id": "warn-ba-order",
  "level": "2",
  "url": "subsec-multiplication-composition.html#warn-ba-order",
  "type": "Warning",
  "number": "5.1.9",
  "title": "Read It from Right to Left!",
  "body": " Read It from Right to Left!  In , the matrix on the right goes first. This is just like , where the inside function goes first. If you switch the order, you get , which is a different matrix! Rotating and then reflecting is not the same as reflecting and then rotating.  "
},
{
  "id": "ex-derive-product",
  "level": "2",
  "url": "subsec-multiplication-composition.html#ex-derive-product",
  "type": "Example",
  "number": "5.1.10",
  "title": "Finding a Formula.",
  "body": " Finding a Formula   Suppose and are matrices, and let be the columns of . Find the columns of .    The first column of is . Simplify it.       The second column of is . Simplify it.      "
},
{
  "id": "def-product-2x2",
  "level": "2",
  "url": "subsec-multiplication-composition.html#def-product-2x2",
  "type": "Definition",
  "number": "5.1.11",
  "title": "The Product of <span class=\"process-math\">\\(2 \\times 2\\)<\/span> Matrices.",
  "body": " The Product of Matrices  Suppose and are matrices, and has columns . The product of with is the matrix It is defined so that .  "
},
{
  "id": "subsec-computing-2x2",
  "level": "1",
  "url": "subsec-computing-2x2.html",
  "type": "Subsection",
  "number": "5.1.3",
  "title": "Computing Matrix Multiplication for 2x2 Matrices",
  "body": " Computing Matrix Multiplication for 2x2 Matrices  We see another way to compute a matrix product, one component at a time. In practice, this is probably the easiest way to do the computation. But the last video is much more important for understanding the concepts!    Watch this first. The notes from the video are typed up below.      Video correction: At 1:10, the second component should be .  Let's look closely at the columns of . The first column is These are dot products! The first component is the first row of dotted with the first column of . The second component is the second row of dotted with the first column of . The second column of works the same way, but with the second column of .   Computing the Product  To find the component of in a certain row and column, take the dot product of that row of with that column of : The rows come from , and the columns come from .    A Quick Example   Compute .     We usually don't write the first step. You can go straight to the second one!    Let's get some more practice, and see how this is useful for linear transformations.   Rotate, Then Reflect   Find the matrix so that first rotates a vector counterclockwise by , and then reflects it over the -axis. Then compute .    Step 1: Set it up  Write down the matrix for each transformation. What order do they go in?  Let be the rotation, and let be the reflection. The rotation goes first, so it goes on the right: .    Step 2: Multiply  Compute the product.       Step 3: Use it  Compute .   Now that we have the product, it's really easy to see where any vector goes!     Now Switch the Order   Find the matrix so that first reflects a vector over the -axis, and then rotates it counterclockwise by . Then compute . Really try this one on your own before you look!    Find .  We have the same and , but now the reflection goes first. So :     Compute .      Matrix Multiplication is Not Commutative!!  We used the same two matrices, but and . In general, You might want this to be true, but it's definitely not!     Summary of Main Ideas    Each component of is a row of dotted with a column of .  The transformation you do first goes on the right.  and are usually different.       "
},
{
  "id": "video-subsec-computing-2x2",
  "level": "2",
  "url": "subsec-computing-2x2.html#video-subsec-computing-2x2",
  "type": "Figure",
  "number": "5.1.12",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "alg-product-2x2",
  "level": "2",
  "url": "subsec-computing-2x2.html#alg-product-2x2",
  "type": "Algorithm",
  "number": "5.1.13",
  "title": "Computing the Product.",
  "body": " Computing the Product  To find the component of in a certain row and column, take the dot product of that row of with that column of : The rows come from , and the columns come from .  "
},
{
  "id": "ex-product-2x2",
  "level": "2",
  "url": "subsec-computing-2x2.html#ex-product-2x2",
  "type": "Example",
  "number": "5.1.14",
  "title": "A Quick Example.",
  "body": " A Quick Example   Compute .     We usually don't write the first step. You can go straight to the second one!   "
},
{
  "id": "ex-rotate-then-reflect-matrix",
  "level": "2",
  "url": "subsec-computing-2x2.html#ex-rotate-then-reflect-matrix",
  "type": "Example",
  "number": "5.1.15",
  "title": "Rotate, Then Reflect.",
  "body": " Rotate, Then Reflect   Find the matrix so that first rotates a vector counterclockwise by , and then reflects it over the -axis. Then compute .    Step 1: Set it up  Write down the matrix for each transformation. What order do they go in?  Let be the rotation, and let be the reflection. The rotation goes first, so it goes on the right: .    Step 2: Multiply  Compute the product.       Step 3: Use it  Compute .   Now that we have the product, it's really easy to see where any vector goes!   "
},
{
  "id": "ex-reflect-then-rotate-matrix",
  "level": "2",
  "url": "subsec-computing-2x2.html#ex-reflect-then-rotate-matrix",
  "type": "Example",
  "number": "5.1.16",
  "title": "Now Switch the Order.",
  "body": " Now Switch the Order   Find the matrix so that first reflects a vector over the -axis, and then rotates it counterclockwise by . Then compute . Really try this one on your own before you look!    Find .  We have the same and , but now the reflection goes first. So :     Compute .    "
},
{
  "id": "warn-not-commutative",
  "level": "2",
  "url": "subsec-computing-2x2.html#warn-not-commutative",
  "type": "Warning",
  "number": "5.1.17",
  "title": "Matrix Multiplication is Not Commutative!!",
  "body": " Matrix Multiplication is Not Commutative!!  We used the same two matrices, but and . In general, You might want this to be true, but it's definitely not!  "
},
{
  "id": "subsec-multiplication-any-size",
  "level": "1",
  "url": "subsec-multiplication-any-size.html",
  "type": "Subsection",
  "number": "5.1.4",
  "title": "Matrix Multiplication for Any Size Matrix",
  "body": " Matrix Multiplication for Any Size Matrix  We see how to multiply matrices of other sizes. It's very similar to the case, and it corresponds to composition of linear transformations in the same way. We just have to be careful that the sizes line up!    Watch this first. The notes from the video are typed up below.      Matrix Multiplication  Suppose is an matrix and is a matrix. Then the product  is the matrix where are the columns of . The component in row and column is    Just like before, . So is the standard matrix of .   Checking the Sizes  Put the sizes next to each other, and smoosh them together: The numbers in the middle have to be the same, or the product is not defined . The numbers on the outside give you the size of the product. The rows come from the first matrix, and the columns come from the second!    Practice, Practice, Practice!   Compute each product, if it is defined. Figure out the size of the answer first!     The sizes are . The 's match, so the product is .      The sizes are . The 's in the middle match, so the product is .      These are the same matrices as the last one, but in the other order! Try to start it. We need the first row dotted with the first column, which is . But we can't take that dot product, because the vectors have different numbers of components!  The sizes tell us the same thing. We have , and the numbers in the middle don't match. So the product is not defined .      Summary of Main Ideas    To multiply , the number of columns of has to equal the number of rows of .  An matrix times a matrix is an matrix.  Always check the sizes first!       "
},
{
  "id": "video-subsec-multiplication-any-size",
  "level": "2",
  "url": "subsec-multiplication-any-size.html#video-subsec-multiplication-any-size",
  "type": "Figure",
  "number": "5.1.18",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-matrix-product",
  "level": "2",
  "url": "subsec-multiplication-any-size.html#def-matrix-product",
  "type": "Definition",
  "number": "5.1.19",
  "title": "Matrix Multiplication.",
  "body": " Matrix Multiplication  Suppose is an matrix and is a matrix. Then the product  is the matrix where are the columns of . The component in row and column is   "
},
{
  "id": "fact-product-size",
  "level": "2",
  "url": "subsec-multiplication-any-size.html#fact-product-size",
  "type": "Fact",
  "number": "5.1.20",
  "title": "Checking the Sizes.",
  "body": " Checking the Sizes  Put the sizes next to each other, and smoosh them together: The numbers in the middle have to be the same, or the product is not defined . The numbers on the outside give you the size of the product. The rows come from the first matrix, and the columns come from the second!  "
},
{
  "id": "ex-product-sizes",
  "level": "2",
  "url": "subsec-multiplication-any-size.html#ex-product-sizes",
  "type": "Example",
  "number": "5.1.21",
  "title": "Practice, Practice, Practice!",
  "body": " Practice, Practice, Practice!   Compute each product, if it is defined. Figure out the size of the answer first!     The sizes are . The 's match, so the product is .      The sizes are . The 's in the middle match, so the product is .      These are the same matrices as the last one, but in the other order! Try to start it. We need the first row dotted with the first column, which is . But we can't take that dot product, because the vectors have different numbers of components!  The sizes tell us the same thing. We have , and the numbers in the middle don't match. So the product is not defined .   "
},
{
  "id": "subsec-multiplication-properties",
  "level": "1",
  "url": "subsec-multiplication-properties.html",
  "type": "Subsection",
  "number": "5.1.5",
  "title": "Properties of Matrix Multiplication and Matrix Powers",
  "body": " Properties of Matrix Multiplication and Matrix Powers  Basically every property you would expect to be true of matrix multiplication is true, except commutativity. We also learn how to take powers of a matrix, which is just repeated multiplication.    Watch this first. The notes from the video are typed up below.      Video correction: At 2:30, the identity matrices are switched. Since is , it should be and .   Be Careful About Order!  In general, . It could happen that for some specific examples, but usually you can expect them to be different.   So we don't get to swap the order. But lots of nice things do happen!   Properties of Matrix Multiplication  Suppose the sizes of are such that everything below is defined, and is a scalar. Then . You can move the parentheses. . You can move the scalar wherever you want. , where is .   In the last one, is the  identity matrix , which has ones along the diagonal and zeros everywhere else. Multiplying by an identity matrix doesn't change anything, just like multiplying a number by !   Multiplying by the Identity   Let .    To compute , what size identity matrix do we need? Check that you get back.   is , so we need on the left, because is defined:     To compute , what size identity matrix do we need?  Now we need on the right, because is defined:      Matrix Powers  Suppose is a square matrix, which means that it is . The matrix power  is the product of with itself times:     Why Does It Have to be Square?   Suppose is . When is defined?    The sizes are . The numbers in the middle have to match, so we need . That means has to be square!     Computing Powers   Let . Compute and .    Compute .       Compute . Do you really have to multiply three matrices?  No! We already did , so group those together:     What if we group it as instead?   It's the same exact matrix! Matrix multiplication is associative, so you can group the 's however you want.      Summary of Main Ideas    Matrix multiplication is associative and distributive, but it is not commutative.  Multiplying by an identity matrix does nothing. Pick the size that makes the product defined!  You can only take powers of a square matrix. You can group the product however you want.       "
},
{
  "id": "video-subsec-multiplication-properties",
  "level": "2",
  "url": "subsec-multiplication-properties.html#video-subsec-multiplication-properties",
  "type": "Figure",
  "number": "5.1.22",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "warn-order-again",
  "level": "2",
  "url": "subsec-multiplication-properties.html#warn-order-again",
  "type": "Warning",
  "number": "5.1.23",
  "title": "Be Careful About Order!",
  "body": " Be Careful About Order!  In general, . It could happen that for some specific examples, but usually you can expect them to be different.  "
},
{
  "id": "fact-multiplication-properties",
  "level": "2",
  "url": "subsec-multiplication-properties.html#fact-multiplication-properties",
  "type": "Fact",
  "number": "5.1.24",
  "title": "Properties of Matrix Multiplication.",
  "body": " Properties of Matrix Multiplication  Suppose the sizes of are such that everything below is defined, and is a scalar. Then . You can move the parentheses. . You can move the scalar wherever you want. , where is .  "
},
{
  "id": "subsec-multiplication-properties-8",
  "level": "2",
  "url": "subsec-multiplication-properties.html#subsec-multiplication-properties-8",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "identity matrix "
},
{
  "id": "ex-identity",
  "level": "2",
  "url": "subsec-multiplication-properties.html#ex-identity",
  "type": "Example",
  "number": "5.1.25",
  "title": "Multiplying by the Identity.",
  "body": " Multiplying by the Identity   Let .    To compute , what size identity matrix do we need? Check that you get back.   is , so we need on the left, because is defined:     To compute , what size identity matrix do we need?  Now we need on the right, because is defined:    "
},
{
  "id": "def-matrix-power",
  "level": "2",
  "url": "subsec-multiplication-properties.html#def-matrix-power",
  "type": "Definition",
  "number": "5.1.26",
  "title": "Matrix Powers.",
  "body": " Matrix Powers  Suppose is a square matrix, which means that it is . The matrix power  is the product of with itself times:   "
},
{
  "id": "ex-why-square",
  "level": "2",
  "url": "subsec-multiplication-properties.html#ex-why-square",
  "type": "Example",
  "number": "5.1.27",
  "title": "Why Does It Have to be Square?",
  "body": " Why Does It Have to be Square?   Suppose is . When is defined?    The sizes are . The numbers in the middle have to match, so we need . That means has to be square!   "
},
{
  "id": "ex-powers",
  "level": "2",
  "url": "subsec-multiplication-properties.html#ex-powers",
  "type": "Example",
  "number": "5.1.28",
  "title": "Computing Powers.",
  "body": " Computing Powers   Let . Compute and .    Compute .       Compute . Do you really have to multiply three matrices?  No! We already did , so group those together:     What if we group it as instead?   It's the same exact matrix! Matrix multiplication is associative, so you can group the 's however you want.   "
},
{
  "id": "practice-5-1",
  "level": "1",
  "url": "practice-5-1.html",
  "type": "Exercises",
  "number": "5.1.6",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    What Can You Conclude?   Suppose and are linear transformations with standard matrices and . Suppose the standard matrix for is . What can you conclude about the products and ?     does first, so goes on the right: We can't tell what is! That would be the standard matrix for , and we don't know anything about it. Order matters!     Finding a Composition with a Product   Let rotate vectors counterclockwise by , and let project vectors onto the -axis.    How does act on vectors geometrically?  It first projects vectors onto the -axis, and then rotates them counterclockwise by . Remember, the one on the right goes first!    Find the standard matrix for by computing the appropriate matrix product.  We have and , so      What Sizes Work?   Suppose is , and is .    What size is ?  gives , so is .    Is defined?  No. The sizes would be , and .        "
},
{
  "id": "prac-5-1-nm",
  "level": "2",
  "url": "practice-5-1.html#prac-5-1-nm",
  "type": "Exercise",
  "number": "5.1.6.1",
  "title": "What Can You Conclude?",
  "body": " What Can You Conclude?   Suppose and are linear transformations with standard matrices and . Suppose the standard matrix for is . What can you conclude about the products and ?     does first, so goes on the right: We can't tell what is! That would be the standard matrix for , and we don't know anything about it. Order matters!   "
},
{
  "id": "prac-5-1-project-rotate",
  "level": "2",
  "url": "practice-5-1.html#prac-5-1-project-rotate",
  "type": "Exercise",
  "number": "5.1.6.2",
  "title": "Finding a Composition with a Product.",
  "body": " Finding a Composition with a Product   Let rotate vectors counterclockwise by , and let project vectors onto the -axis.    How does act on vectors geometrically?  It first projects vectors onto the -axis, and then rotates them counterclockwise by . Remember, the one on the right goes first!    Find the standard matrix for by computing the appropriate matrix product.  We have and , so    "
},
{
  "id": "prac-5-1-sizes",
  "level": "2",
  "url": "practice-5-1.html#prac-5-1-sizes",
  "type": "Exercise",
  "number": "5.1.6.3",
  "title": "What Sizes Work?",
  "body": " What Sizes Work?   Suppose is , and is .    What size is ?  gives , so is .    Is defined?  No. The sizes would be , and .   "
},
{
  "id": "homework-5-1",
  "level": "1",
  "url": "homework-5-1.html",
  "type": "Exercises",
  "number": "5.1.7",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Products and Compositions   Suppose is the standard matrix for the linear transformation , and is the standard matrix for . Suppose that and and This question can be done very quickly, with little to no computation, if you use the right definitions!    What is the standard matrix for ? What is the standard matrix for ?  for , and for    What does the product equal?     What does the product equal?      Both Orders   Let be the linear transformation that rotates vectors counterclockwise by , and let be the linear transformation that reflects vectors over the -axis. Let and be their standard matrices.    How does act on vectors geometrically? How does act on vectors geometrically? (Just say in words what is happening to the vectors, and in what order.)  first rotates counterclockwise by , and then reflects over the -axis. first reflects over the -axis, and then rotates.    Find the standard matrix for by computing the appropriate matrix product.     Find the standard matrix for by computing the appropriate matrix product.     Set . Confirm that by computing each side separately.  Both sides are .     Is It Defined?   Let and . Perform each computation, or explain why the operation is undefined.         Undefined, because the sizes are         Undefined, because is not square         The Same Product, Two Ways   Let and . Let and be the columns of .    Compute and , and use them to find .  and , so    Compute again, using rows dotted with columns.      When Do They Commute?   Let and . What value(s) of , if any, make ?      True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    For all matrices , we have .  False    If is defined, then is also defined.  False    If is and is , then is .  True        "
},
{
  "id": "hw-5-1-concepts",
  "level": "2",
  "url": "homework-5-1.html#hw-5-1-concepts",
  "type": "Exercise",
  "number": "5.1.7.1",
  "title": "Products and Compositions.",
  "body": " Products and Compositions   Suppose is the standard matrix for the linear transformation , and is the standard matrix for . Suppose that and and This question can be done very quickly, with little to no computation, if you use the right definitions!    What is the standard matrix for ? What is the standard matrix for ?  for , and for    What does the product equal?     What does the product equal?    "
},
{
  "id": "hw-5-1-two-orders",
  "level": "2",
  "url": "homework-5-1.html#hw-5-1-two-orders",
  "type": "Exercise",
  "number": "5.1.7.2",
  "title": "Both Orders.",
  "body": " Both Orders   Let be the linear transformation that rotates vectors counterclockwise by , and let be the linear transformation that reflects vectors over the -axis. Let and be their standard matrices.    How does act on vectors geometrically? How does act on vectors geometrically? (Just say in words what is happening to the vectors, and in what order.)  first rotates counterclockwise by , and then reflects over the -axis. first reflects over the -axis, and then rotates.    Find the standard matrix for by computing the appropriate matrix product.     Find the standard matrix for by computing the appropriate matrix product.     Set . Confirm that by computing each side separately.  Both sides are .   "
},
{
  "id": "hw-5-1-compute",
  "level": "2",
  "url": "homework-5-1.html#hw-5-1-compute",
  "type": "Exercise",
  "number": "5.1.7.3",
  "title": "Is It Defined?",
  "body": " Is It Defined?   Let and . Perform each computation, or explain why the operation is undefined.         Undefined, because the sizes are         Undefined, because is not square       "
},
{
  "id": "hw-5-1-two-ways",
  "level": "2",
  "url": "homework-5-1.html#hw-5-1-two-ways",
  "type": "Exercise",
  "number": "5.1.7.4",
  "title": "The Same Product, Two Ways.",
  "body": " The Same Product, Two Ways   Let and . Let and be the columns of .    Compute and , and use them to find .  and , so    Compute again, using rows dotted with columns.    "
},
{
  "id": "hw-5-1-commute",
  "level": "2",
  "url": "homework-5-1.html#hw-5-1-commute",
  "type": "Exercise",
  "number": "5.1.7.5",
  "title": "When Do They Commute?",
  "body": " When Do They Commute?   Let and . What value(s) of , if any, make ?    "
},
{
  "id": "hw-5-1-true-false",
  "level": "2",
  "url": "homework-5-1.html#hw-5-1-true-false",
  "type": "Exercise",
  "number": "5.1.7.6",
  "title": "True or False.",
  "body": " True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    For all matrices , we have .  False    If is defined, then is also defined.  False    If is and is , then is .  True   "
},
{
  "id": "subsec-inverse",
  "level": "1",
  "url": "subsec-inverse.html",
  "type": "Subsection",
  "number": "5.2.1",
  "title": "The Inverse of a Matrix",
  "body": " The Inverse of a Matrix  If a matrix corresponds to the linear transformation , then the inverse of is the matrix that corresponds to undoing !    Watch this first. The notes from the video are typed up below.      Video correction: At 1:16, the output should have two components, because the domain and codomain are the same. For example, if , then .  Suppose , so the domain and codomain are the same. You've seen inverse functions before, and this is the same idea. If sends to , then the inverse transformation  sends back to . It undoes what did!   A diagram with two ovals. An arrow labeled T goes from the vector x in the first oval to the vector y in the second oval. An arrow labeled T inverse goes from y back to x.   For example, if , then . The inputs and outputs switch places.   The Inverse of a Matrix  Suppose is a linear transformation with standard matrix . If exists, then its standard matrix is called the inverse of , and we write it as . So     Undoing a Rotation   Let be the matrix so that rotates the plane counterclockwise by . Find . We can do this without even computing !    Step 1: Think about how to undo it  If you rotate a vector counterclockwise by , how do you undo it?  Rotate it back! So rotates vectors clockwise by . Another way to say this is that it rotates counterclockwise by .    Step 2: Find the matrix  Use the rotation matrix to find .  Plug in :      Undoing a Stretch   Let , so stretches vectors horizontally by a factor of . Find .    Step 1: Think about how to undo it  How do you undo a horizontal stretch by ?  Shrink it back! For example, sends to , and we need to send back to . So is a horizontal shrink with .    Step 2: Find the matrix  What is ?       Summary of Main Ideas    undoes , and its standard matrix is .  For a geometric transformation, just ask yourself how to undo it!       "
},
{
  "id": "video-subsec-inverse",
  "level": "2",
  "url": "subsec-inverse.html#video-subsec-inverse",
  "type": "Figure",
  "number": "5.2.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-inverse-transformation",
  "level": "2",
  "url": "subsec-inverse.html#def-inverse-transformation",
  "type": "Definition",
  "number": "5.2.2",
  "title": "The Inverse of a Matrix.",
  "body": " The Inverse of a Matrix  Suppose is a linear transformation with standard matrix . If exists, then its standard matrix is called the inverse of , and we write it as . So   "
},
{
  "id": "ex-inverse-rotation",
  "level": "2",
  "url": "subsec-inverse.html#ex-inverse-rotation",
  "type": "Example",
  "number": "5.2.3",
  "title": "Undoing a Rotation.",
  "body": " Undoing a Rotation   Let be the matrix so that rotates the plane counterclockwise by . Find . We can do this without even computing !    Step 1: Think about how to undo it  If you rotate a vector counterclockwise by , how do you undo it?  Rotate it back! So rotates vectors clockwise by . Another way to say this is that it rotates counterclockwise by .    Step 2: Find the matrix  Use the rotation matrix to find .  Plug in :    "
},
{
  "id": "ex-inverse-stretch",
  "level": "2",
  "url": "subsec-inverse.html#ex-inverse-stretch",
  "type": "Example",
  "number": "5.2.4",
  "title": "Undoing a Stretch.",
  "body": " Undoing a Stretch   Let , so stretches vectors horizontally by a factor of . Find .    Step 1: Think about how to undo it  How do you undo a horizontal stretch by ?  Shrink it back! For example, sends to , and we need to send back to . So is a horizontal shrink with .    Step 2: Find the matrix  What is ?    "
},
{
  "id": "subsec-inverse-properties",
  "level": "1",
  "url": "subsec-inverse-properties.html",
  "type": "Subsection",
  "number": "5.2.2",
  "title": "Properties of Inverses",
  "body": " Properties of Inverses  We discuss some important properties of inverse matrices, including a definition that doesn't mention transformations at all. One thing to notice is that inverses are only defined for square matrices.    Watch this first. The notes from the video are typed up below.     On the last page, we saw that has the inverse . Scaling by undoes scaling by . But it goes the other way too: scaling by undoes scaling by ! So is the inverse of .   The Inverse of the Inverse   . The inverse of the inverse is the original matrix!   What happens if you do , and then undo it? You're back where you started, so . This is the transformation that does nothing, and its standard matrix is the identity matrix, . We know that composition corresponds to multiplying matrices, so . In the same way, . This gives us another way to define the inverse!   The Inverse of a Matrix (Again)  Suppose is an matrix. Then is the inverse of if it satisfies     Checking an Inverse   Check that is the inverse of .           Two Quick Observations  You only have to check one of them! If , then is automatically true, and vice versa. The inverse of a matrix is unique . A matrix can't have two different inverses.    The Inverse of a Product  If and are matrices that have inverses, then Notice that the order reverses !    Why Does the Order Reverse?   This might not have been your first guess! Here are two ways to see it.    With algebra  Show that is the inverse of , by multiplying them.   The and have to be next to each other to cancel out. That's why the order switches!    With transformations  Suppose you do first, and then . How do you undo it?  You have to undo first, and then undo ! So .   A diagram with three ovals in a row. Going to the right, the arrows are S and then T. Going back to the left, the arrows are T inverse and then S inverse.   It's like putting on your socks and then your shoes. To undo it, you take off your shoes first!     Undoing a Composition   Let be the transformation that first rotates the plane counterclockwise by , and then stretches vectors horizontally by a factor of . Find the standard matrix for . (Careful, we're relabeling here! This time, is the stretch and is the rotation.)    Step 1: Set it up  Write the standard matrix for as a product.  The rotation goes first, so it goes on the right. The standard matrix for is .    Step 2: Find the two inverses  What are and ?  We found both on the last page! and .    Step 3: Use the property  Find the standard matrix for .         Summary of Main Ideas    satisfies , and you only have to check one side.   . The order reverses!       "
},
{
  "id": "video-subsec-inverse-properties",
  "level": "2",
  "url": "subsec-inverse-properties.html#video-subsec-inverse-properties",
  "type": "Figure",
  "number": "5.2.5",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "fact-inverse-of-inverse",
  "level": "2",
  "url": "subsec-inverse-properties.html#fact-inverse-of-inverse",
  "type": "Fact",
  "number": "5.2.6",
  "title": "The Inverse of the Inverse.",
  "body": " The Inverse of the Inverse   . The inverse of the inverse is the original matrix!  "
},
{
  "id": "def-inverse",
  "level": "2",
  "url": "subsec-inverse-properties.html#def-inverse",
  "type": "Definition",
  "number": "5.2.7",
  "title": "The Inverse of a Matrix (Again).",
  "body": " The Inverse of a Matrix (Again)  Suppose is an matrix. Then is the inverse of if it satisfies   "
},
{
  "id": "ex-check-inverse",
  "level": "2",
  "url": "subsec-inverse-properties.html#ex-check-inverse",
  "type": "Example",
  "number": "5.2.8",
  "title": "Checking an Inverse.",
  "body": " Checking an Inverse   Check that is the inverse of .         "
},
{
  "id": "fact-inverse-observations",
  "level": "2",
  "url": "subsec-inverse-properties.html#fact-inverse-observations",
  "type": "Fact",
  "number": "5.2.9",
  "title": "Two Quick Observations.",
  "body": " Two Quick Observations  You only have to check one of them! If , then is automatically true, and vice versa. The inverse of a matrix is unique . A matrix can't have two different inverses.  "
},
{
  "id": "thm-inverse-product",
  "level": "2",
  "url": "subsec-inverse-properties.html#thm-inverse-product",
  "type": "Theorem",
  "number": "5.2.10",
  "title": "The Inverse of a Product.",
  "body": " The Inverse of a Product  If and are matrices that have inverses, then Notice that the order reverses !  "
},
{
  "id": "ex-why-inverse-product",
  "level": "2",
  "url": "subsec-inverse-properties.html#ex-why-inverse-product",
  "type": "Example",
  "number": "5.2.11",
  "title": "Why Does the Order Reverse?",
  "body": " Why Does the Order Reverse?   This might not have been your first guess! Here are two ways to see it.    With algebra  Show that is the inverse of , by multiplying them.   The and have to be next to each other to cancel out. That's why the order switches!    With transformations  Suppose you do first, and then . How do you undo it?  You have to undo first, and then undo ! So .   A diagram with three ovals in a row. Going to the right, the arrows are S and then T. Going back to the left, the arrows are T inverse and then S inverse.   It's like putting on your socks and then your shoes. To undo it, you take off your shoes first!   "
},
{
  "id": "ex-inverse-composition",
  "level": "2",
  "url": "subsec-inverse-properties.html#ex-inverse-composition",
  "type": "Example",
  "number": "5.2.12",
  "title": "Undoing a Composition.",
  "body": " Undoing a Composition   Let be the transformation that first rotates the plane counterclockwise by , and then stretches vectors horizontally by a factor of . Find the standard matrix for . (Careful, we're relabeling here! This time, is the stretch and is the rotation.)    Step 1: Set it up  Write the standard matrix for as a product.  The rotation goes first, so it goes on the right. The standard matrix for is .    Step 2: Find the two inverses  What are and ?  We found both on the last page! and .    Step 3: Use the property  Find the standard matrix for .      "
},
{
  "id": "subsec-transpose",
  "level": "1",
  "url": "subsec-transpose.html",
  "type": "Subsection",
  "number": "5.2.3",
  "title": "The Transpose of a Matrix",
  "body": " The Transpose of a Matrix  To compute the transpose of a matrix, we simply swap the roles of the rows and columns!    Watch this first. The notes from the video are typed up below.      The Transpose  The transpose of an matrix is the matrix where . In other words, the rows of are the columns of , and vice versa.    Finding a Transpose   Let .    Find .  Turn the rows into columns. The first row, , becomes the first column. The second row, , becomes the second column. You could also turn the columns into rows. You get the same thing!    Find . What do you notice?   We swapped everything back, so we get the original matrix!     More Transposes   These should be pretty quick! Before you find each transpose, figure out what size it should be.      is , so is .       is , so is .       It's the same matrix! When , the matrix is called symmetric .    Now try to guess the properties of the transpose before you look at the box. The last one is the hardest to guess!   Properties of the Transpose  for any scalar . The order reverses!   The last one should look familiar. It works just like the inverse of a product, !   Simplifying an Expression   Simplify the expression .    Reverse the order, and take the transpose of each one: There's no good way to simplify this any further.      Summary of Main Ideas    The transpose turns rows into columns, and columns into rows.  . The order reverses, just like with inverses!  A matrix is symmetric if it is equal to its transpose.       "
},
{
  "id": "video-subsec-transpose",
  "level": "2",
  "url": "subsec-transpose.html#video-subsec-transpose",
  "type": "Figure",
  "number": "5.2.13",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-transpose",
  "level": "2",
  "url": "subsec-transpose.html#def-transpose",
  "type": "Definition",
  "number": "5.2.14",
  "title": "The Transpose.",
  "body": " The Transpose  The transpose of an matrix is the matrix where . In other words, the rows of are the columns of , and vice versa.  "
},
{
  "id": "ex-transpose",
  "level": "2",
  "url": "subsec-transpose.html#ex-transpose",
  "type": "Example",
  "number": "5.2.15",
  "title": "Finding a Transpose.",
  "body": " Finding a Transpose   Let .    Find .  Turn the rows into columns. The first row, , becomes the first column. The second row, , becomes the second column. You could also turn the columns into rows. You get the same thing!    Find . What do you notice?   We swapped everything back, so we get the original matrix!   "
},
{
  "id": "ex-more-transposes",
  "level": "2",
  "url": "subsec-transpose.html#ex-more-transposes",
  "type": "Example",
  "number": "5.2.16",
  "title": "More Transposes.",
  "body": " More Transposes   These should be pretty quick! Before you find each transpose, figure out what size it should be.      is , so is .       is , so is .       It's the same matrix! When , the matrix is called symmetric .   "
},
{
  "id": "fact-transpose-properties",
  "level": "2",
  "url": "subsec-transpose.html#fact-transpose-properties",
  "type": "Fact",
  "number": "5.2.17",
  "title": "Properties of the Transpose.",
  "body": " Properties of the Transpose  for any scalar . The order reverses!  "
},
{
  "id": "ex-simplify-transpose",
  "level": "2",
  "url": "subsec-transpose.html#ex-simplify-transpose",
  "type": "Example",
  "number": "5.2.18",
  "title": "Simplifying an Expression.",
  "body": " Simplifying an Expression   Simplify the expression .    Reverse the order, and take the transpose of each one: There's no good way to simplify this any further.   "
},
{
  "id": "practice-5-2",
  "level": "1",
  "url": "practice-5-2.html",
  "type": "Exercises",
  "number": "5.2.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Undoing a Rotation   Let be the transformation that rotates vectors counterclockwise by .    Describe how acts on vectors.  To undo it, rotate back clockwise by . But rotating clockwise by is the same as rotating counterclockwise by , because it's half a turn either way! So .    Find the standard matrix for by figuring out where and go.  After half a turn, goes to , and goes to . So the standard matrix is     Check that .  Here and are the same matrix:      Simplify as Much as Possible   Let be matrices where exist. Simplify     Work on one group at a time, and reverse the order each time:      Put them together, and cancel out what's next to its inverse: We can't simplify any further, because the and are not next to each other. Remember, we can't swap the order!        "
},
{
  "id": "prac-5-2-undo-rotation",
  "level": "2",
  "url": "practice-5-2.html#prac-5-2-undo-rotation",
  "type": "Exercise",
  "number": "5.2.4.1",
  "title": "Undoing a Rotation.",
  "body": " Undoing a Rotation   Let be the transformation that rotates vectors counterclockwise by .    Describe how acts on vectors.  To undo it, rotate back clockwise by . But rotating clockwise by is the same as rotating counterclockwise by , because it's half a turn either way! So .    Find the standard matrix for by figuring out where and go.  After half a turn, goes to , and goes to . So the standard matrix is     Check that .  Here and are the same matrix:    "
},
{
  "id": "prac-5-2-simplify",
  "level": "2",
  "url": "practice-5-2.html#prac-5-2-simplify",
  "type": "Exercise",
  "number": "5.2.4.2",
  "title": "Simplify as Much as Possible.",
  "body": " Simplify as Much as Possible   Let be matrices where exist. Simplify     Work on one group at a time, and reverse the order each time:      Put them together, and cancel out what's next to its inverse: We can't simplify any further, because the and are not next to each other. Remember, we can't swap the order!   "
},
{
  "id": "homework-5-2",
  "level": "1",
  "url": "homework-5-2.html",
  "type": "Exercises",
  "number": "5.2.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Undoing a Reflection   Let be the transformation that reflects vectors over the -axis.    Describe how must act on vectors. Just give a brief justification with words and\/or drawings.  also reflects vectors over the -axis.    Find the standard matrix for by first describing where and must go under , and then putting their outputs into the columns. Your justification should just be a geometric explanation. Do not use any formula for inverse matrices. We will learn those later!     Let be the standard matrix for , and let be the matrix you found in part (b). Confirm, by performing the computations, that and .  Both products are .     Undoing a Rotation   Let be the transformation that rotates vectors counterclockwise by .    Describe how must act on vectors.  rotates vectors clockwise by . This is the same as rotating counterclockwise by .    Find the standard matrix for by describing where and must go. Again, do not use any formula for inverse matrices.     Let be the standard matrix for . Confirm that and .  , and both products are .     A Transpose and Sizes   Let and . Compute , or explain why it is undefined.   Undefined, because is and is    Simplify as Much as Possible   Let be matrices where the inverses exist. Simplify the expression as much as possible, and show all of your work:          "
},
{
  "id": "hw-5-2-reflection",
  "level": "2",
  "url": "homework-5-2.html#hw-5-2-reflection",
  "type": "Exercise",
  "number": "5.2.5.1",
  "title": "Undoing a Reflection.",
  "body": " Undoing a Reflection   Let be the transformation that reflects vectors over the -axis.    Describe how must act on vectors. Just give a brief justification with words and\/or drawings.  also reflects vectors over the -axis.    Find the standard matrix for by first describing where and must go under , and then putting their outputs into the columns. Your justification should just be a geometric explanation. Do not use any formula for inverse matrices. We will learn those later!     Let be the standard matrix for , and let be the matrix you found in part (b). Confirm, by performing the computations, that and .  Both products are .   "
},
{
  "id": "hw-5-2-rotation",
  "level": "2",
  "url": "homework-5-2.html#hw-5-2-rotation",
  "type": "Exercise",
  "number": "5.2.5.2",
  "title": "Undoing a Rotation.",
  "body": " Undoing a Rotation   Let be the transformation that rotates vectors counterclockwise by .    Describe how must act on vectors.  rotates vectors clockwise by . This is the same as rotating counterclockwise by .    Find the standard matrix for by describing where and must go. Again, do not use any formula for inverse matrices.     Let be the standard matrix for . Confirm that and .  , and both products are .   "
},
{
  "id": "hw-5-2-transpose",
  "level": "2",
  "url": "homework-5-2.html#hw-5-2-transpose",
  "type": "Exercise",
  "number": "5.2.5.3",
  "title": "A Transpose and Sizes.",
  "body": " A Transpose and Sizes   Let and . Compute , or explain why it is undefined.   Undefined, because is and is  "
},
{
  "id": "hw-5-2-simplify",
  "level": "2",
  "url": "homework-5-2.html#hw-5-2-simplify",
  "type": "Exercise",
  "number": "5.2.5.4",
  "title": "Simplify as Much as Possible.",
  "body": " Simplify as Much as Possible   Let be matrices where the inverses exist. Simplify the expression as much as possible, and show all of your work:     "
},
{
  "id": "subsec-row-space",
  "level": "1",
  "url": "subsec-row-space.html",
  "type": "Subsection",
  "number": "5.3.1",
  "title": "The Row Space and the Rank of the Transpose",
  "body": " The Row Space and the Rank of the Transpose  Just as the column space of a matrix is the span of the columns, the row space is the span of the rows. We learn an important fact: the rank of is equal to the rank of ! So the number of linearly independent columns is always the same as the number of linearly independent rows.    Watch this first. The notes from the video are typed up below.      Row Space  The row space of is the span of the rows of . The rows of are the columns of , so the row space of is the same thing as the column space of .    The Rank of the Transpose  The rank of equals the rank of . That is, the row space of has the same dimension as the column space of .   Why is this true? Let's look at a matrix in reduced echelon form: There are pivots, so the dimension of the column space is . Now look at the rows. The rows with pivots are linearly independent, and the other rows are all zeros. So the dimension of the row space is also the number of pivots, which is !   Filling in the Details   There are two things here to think about. Try to explain them on your own first!    Why don't row operations change the row space?  After a row operation, each new row is just a linear combination of the old rows. So we never get anything that wasn't already in the span. And we can always undo a row operation, so we never lose anything either.    Why are the rows with pivots linearly independent?  In reduced echelon form, each of these rows has a in its pivot column, and all of the other rows have a there. So you can't make one of these rows out of the others!     Rows and Columns Behave Differently  Row operations can change the column space, but they don't change its dimension . For example, the span of the columns could be a plane before and a plane after, but it might be a different plane! The row space is even better, because it doesn't change at all!    Another Way to Find the Rank  The rank is the maximal number of linearly independent columns. It is also the maximal number of linearly independent rows .    Finding the Rank by Looking at the Rows   Find the rank of . Do you notice anything about the rows?    The second row is times the first row, so it is redundant. The first and third rows are not multiples of each other, so they are linearly independent. The maximal number of linearly independent rows is , so the rank is .  We can always go back to counting pivots, but looking at the rows can be a lot faster!     What is the Biggest Possible Rank?   What is the biggest possible rank of a matrix with each size?    A matrix  There are only rows, so there can't be more than linearly independent rows. The biggest possible rank is the minimum of and , which is .    A matrix  There are only columns. The biggest possible rank is the minimum of and , which is .      Summary of Main Ideas    The row space of is the span of the rows. It is the column space of .   You can find the rank by counting linearly independent rows or linearly independent columns.  The rank of an matrix is at most the minimum of and .       "
},
{
  "id": "video-subsec-row-space",
  "level": "2",
  "url": "subsec-row-space.html#video-subsec-row-space",
  "type": "Figure",
  "number": "5.3.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-row-space",
  "level": "2",
  "url": "subsec-row-space.html#def-row-space",
  "type": "Definition",
  "number": "5.3.2",
  "title": "Row Space.",
  "body": " Row Space  The row space of is the span of the rows of . The rows of are the columns of , so the row space of is the same thing as the column space of .  "
},
{
  "id": "thm-rank-transpose",
  "level": "2",
  "url": "subsec-row-space.html#thm-rank-transpose",
  "type": "Theorem",
  "number": "5.3.3",
  "title": "The Rank of the Transpose.",
  "body": " The Rank of the Transpose  The rank of equals the rank of . That is, the row space of has the same dimension as the column space of .  "
},
{
  "id": "ex-why-row-space",
  "level": "2",
  "url": "subsec-row-space.html#ex-why-row-space",
  "type": "Example",
  "number": "5.3.4",
  "title": "Filling in the Details.",
  "body": " Filling in the Details   There are two things here to think about. Try to explain them on your own first!    Why don't row operations change the row space?  After a row operation, each new row is just a linear combination of the old rows. So we never get anything that wasn't already in the span. And we can always undo a row operation, so we never lose anything either.    Why are the rows with pivots linearly independent?  In reduced echelon form, each of these rows has a in its pivot column, and all of the other rows have a there. So you can't make one of these rows out of the others!   "
},
{
  "id": "warn-row-vs-column-space",
  "level": "2",
  "url": "subsec-row-space.html#warn-row-vs-column-space",
  "type": "Remark",
  "number": "5.3.5",
  "title": "Rows and Columns Behave Differently.",
  "body": " Rows and Columns Behave Differently  Row operations can change the column space, but they don't change its dimension . For example, the span of the columns could be a plane before and a plane after, but it might be a different plane! The row space is even better, because it doesn't change at all!  "
},
{
  "id": "fact-rank-by-rows",
  "level": "2",
  "url": "subsec-row-space.html#fact-rank-by-rows",
  "type": "Fact",
  "number": "5.3.6",
  "title": "Another Way to Find the Rank.",
  "body": " Another Way to Find the Rank  The rank is the maximal number of linearly independent columns. It is also the maximal number of linearly independent rows .  "
},
{
  "id": "ex-rank-by-rows",
  "level": "2",
  "url": "subsec-row-space.html#ex-rank-by-rows",
  "type": "Example",
  "number": "5.3.7",
  "title": "Finding the Rank by Looking at the Rows.",
  "body": " Finding the Rank by Looking at the Rows   Find the rank of . Do you notice anything about the rows?    The second row is times the first row, so it is redundant. The first and third rows are not multiples of each other, so they are linearly independent. The maximal number of linearly independent rows is , so the rank is .  We can always go back to counting pivots, but looking at the rows can be a lot faster!   "
},
{
  "id": "ex-biggest-rank",
  "level": "2",
  "url": "subsec-row-space.html#ex-biggest-rank",
  "type": "Example",
  "number": "5.3.8",
  "title": "What is the Biggest Possible Rank?",
  "body": " What is the Biggest Possible Rank?   What is the biggest possible rank of a matrix with each size?    A matrix  There are only rows, so there can't be more than linearly independent rows. The biggest possible rank is the minimum of and , which is .    A matrix  There are only columns. The biggest possible rank is the minimum of and , which is .   "
},
{
  "id": "subsec-invertible-singular",
  "level": "1",
  "url": "subsec-invertible-singular.html",
  "type": "Subsection",
  "number": "5.3.2",
  "title": "Invertible and Singular Matrices",
  "body": " Invertible and Singular Matrices  Not all matrices are invertible! We see why, and then we use the rank to quickly figure out which ones are.    Watch this first. The notes from the video are typed up below.      A Matrix Without an Inverse   Let , so projects vectors onto the -axis. Can we undo it?    What should be?  Everything on the line gets sent to . There are infinitely many choices, so it's unclear what to choose!    What should be?  Everything gets projected onto the -axis, so nothing maps to . We don't even have a value to choose!    What does this tell us about ?   does not exist, so does not exist. The matrix is not invertible .   Two graphs. In the domain, the vertical line x = 2 is highlighted. In the codomain, the whole line goes to the point (2, 0) on the x-axis. The point (1, 1) is marked to show that nothing maps to it.      Invertible and Singular Matrices  An matrix is invertible if it has an inverse . If no such inverse exists, then is singular .   In the example, there were two things that went wrong. Some outputs had too many inputs, so was not one-to-one. And some outputs had no inputs, so was not onto. Those are the only two things that can go wrong!   When is a Transformation Invertible?  A transformation is invertible if and only if it is one-to-one and onto .    Why Do We Need Both?   We want to be the vector that gets sent to . Why do we need to be onto? Why do we need it to be one-to-one?       exists because is onto. Everything in the codomain gets mapped to.  is unique because is one-to-one. Each output has a unique input.      For linear transformations, we know even more. Onto means that the rank is , and one-to-one means that the nullity is . But by the rank-nullity theorem, . If the rank is , then the nullity has to be , and if the nullity is , then the rank has to be . So we only need to check one of them!   Using the Rank or the Nullity  Suppose is an matrix. is invertible if and only if . is invertible if and only if .     Only for Square Matrices!  There are two different 's hiding here. For onto, is the dimension of the codomain (the rows). In the rank-nullity theorem, is the dimension of the domain (the columns). They are the same number because is square! We only talk about invertibility for square matrices.    Is It Invertible?   Determine whether each matrix is invertible.     Get it into echelon form, and find the rank: Using : The rank is , and the matrix is . So it is invertible !    . Is there a quick way?  The third row is times the second row, so the rows are linearly dependent. That means the rank is less than , so the matrix is singular . We don't even have to find the exact rank!     A Quick Way to See It  If the rows of a square matrix are linearly dependent, or if the columns are linearly dependent, then the matrix is singular.     Summary of Main Ideas    An invertible matrix has an inverse, and a singular matrix does not.  is invertible exactly when is one-to-one and onto.  An matrix is invertible exactly when the rank is , which is the same as the nullity being .  Look for dependent rows or columns first. It might save you a lot of work!       "
},
{
  "id": "video-subsec-invertible-singular",
  "level": "2",
  "url": "subsec-invertible-singular.html#video-subsec-invertible-singular",
  "type": "Figure",
  "number": "5.3.9",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-not-invertible",
  "level": "2",
  "url": "subsec-invertible-singular.html#ex-not-invertible",
  "type": "Example",
  "number": "5.3.10",
  "title": "A Matrix Without an Inverse.",
  "body": " A Matrix Without an Inverse   Let , so projects vectors onto the -axis. Can we undo it?    What should be?  Everything on the line gets sent to . There are infinitely many choices, so it's unclear what to choose!    What should be?  Everything gets projected onto the -axis, so nothing maps to . We don't even have a value to choose!    What does this tell us about ?   does not exist, so does not exist. The matrix is not invertible .   Two graphs. In the domain, the vertical line x = 2 is highlighted. In the codomain, the whole line goes to the point (2, 0) on the x-axis. The point (1, 1) is marked to show that nothing maps to it.    "
},
{
  "id": "def-invertible",
  "level": "2",
  "url": "subsec-invertible-singular.html#def-invertible",
  "type": "Definition",
  "number": "5.3.11",
  "title": "Invertible and Singular Matrices.",
  "body": " Invertible and Singular Matrices  An matrix is invertible if it has an inverse . If no such inverse exists, then is singular .  "
},
{
  "id": "thm-invertible-onto-one-to-one",
  "level": "2",
  "url": "subsec-invertible-singular.html#thm-invertible-onto-one-to-one",
  "type": "Theorem",
  "number": "5.3.12",
  "title": "When is a Transformation Invertible?",
  "body": " When is a Transformation Invertible?  A transformation is invertible if and only if it is one-to-one and onto .  "
},
{
  "id": "ex-why-invertible",
  "level": "2",
  "url": "subsec-invertible-singular.html#ex-why-invertible",
  "type": "Example",
  "number": "5.3.13",
  "title": "Why Do We Need Both?",
  "body": " Why Do We Need Both?   We want to be the vector that gets sent to . Why do we need to be onto? Why do we need it to be one-to-one?       exists because is onto. Everything in the codomain gets mapped to.  is unique because is one-to-one. Each output has a unique input.     "
},
{
  "id": "thm-invertible-rank",
  "level": "2",
  "url": "subsec-invertible-singular.html#thm-invertible-rank",
  "type": "Theorem",
  "number": "5.3.14",
  "title": "Using the Rank or the Nullity.",
  "body": " Using the Rank or the Nullity  Suppose is an matrix. is invertible if and only if . is invertible if and only if .   "
},
{
  "id": "warn-square-only",
  "level": "2",
  "url": "subsec-invertible-singular.html#warn-square-only",
  "type": "Warning",
  "number": "5.3.15",
  "title": "Only for Square Matrices!",
  "body": " Only for Square Matrices!  There are two different 's hiding here. For onto, is the dimension of the codomain (the rows). In the rank-nullity theorem, is the dimension of the domain (the columns). They are the same number because is square! We only talk about invertibility for square matrices.  "
},
{
  "id": "ex-check-invertible",
  "level": "2",
  "url": "subsec-invertible-singular.html#ex-check-invertible",
  "type": "Example",
  "number": "5.3.16",
  "title": "Is It Invertible?",
  "body": " Is It Invertible?   Determine whether each matrix is invertible.     Get it into echelon form, and find the rank: Using : The rank is , and the matrix is . So it is invertible !    . Is there a quick way?  The third row is times the second row, so the rows are linearly dependent. That means the rank is less than , so the matrix is singular . We don't even have to find the exact rank!   "
},
{
  "id": "fact-dependent-singular",
  "level": "2",
  "url": "subsec-invertible-singular.html#fact-dependent-singular",
  "type": "Fact",
  "number": "5.3.17",
  "title": "A Quick Way to See It.",
  "body": " A Quick Way to See It  If the rows of a square matrix are linearly dependent, or if the columns are linearly dependent, then the matrix is singular.  "
},
{
  "id": "subsec-inverse-2x2",
  "level": "1",
  "url": "subsec-inverse-2x2.html",
  "type": "Subsection",
  "number": "5.3.3",
  "title": "The Inverse of a 2x2 Matrix",
  "body": " The Inverse of a 2x2 Matrix  There's a formula that lets us quickly find the inverse of a matrix. It also tells us when the matrix is invertible!    Watch this first. The notes from the video are typed up below.      The Inverse of a Matrix  If , then is invertible precisely when , and    So you swap and , change the signs of and , and divide by .   Where Does This Come From?   You don't need to know this to use the formula, but it's good to see that it isn't magic!    Why does tell us if is invertible? (Assume that and are not . You can check those cases separately.)  There are only two rows, so is singular when one row is a multiple of the other. Row 2 is a multiple of row 1 exactly when . Cross multiply, and this is the same as . So the rows are linearly independent exactly when !    Check that the formula works.  Multiply it by , and see if you get the identity matrix:      Using the Formula   Find the inverse of , if it exists.    Step 1: Check if it is invertible  Compute . Is invertible?  . This is not , so is invertible!    Step 2: Find the inverse  Use the formula to find .   To check your answer, multiply it by . You should get !     When There is No Inverse   Find the inverse of , if it exists.    Compute .  , so is singular . If you tried to use the formula, you would be dividing by !    What are two other ways to see that is singular?  The second row is times the first row, so the rows are linearly dependent. The second column is also times the first column, so the columns are linearly dependent. Either one tells us that the rank is less than .      Summary of Main Ideas    is invertible exactly when .   If , then the matrix is singular.       "
},
{
  "id": "video-subsec-inverse-2x2",
  "level": "2",
  "url": "subsec-inverse-2x2.html#video-subsec-inverse-2x2",
  "type": "Figure",
  "number": "5.3.18",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-inverse-2x2",
  "level": "2",
  "url": "subsec-inverse-2x2.html#thm-inverse-2x2",
  "type": "Theorem",
  "number": "5.3.19",
  "title": "The Inverse of a <span class=\"process-math\">\\(2 \\times 2\\)<\/span> Matrix.",
  "body": " The Inverse of a Matrix  If , then is invertible precisely when , and   "
},
{
  "id": "ex-why-ad-bc",
  "level": "2",
  "url": "subsec-inverse-2x2.html#ex-why-ad-bc",
  "type": "Example",
  "number": "5.3.20",
  "title": "Where Does This Come From?",
  "body": " Where Does This Come From?   You don't need to know this to use the formula, but it's good to see that it isn't magic!    Why does tell us if is invertible? (Assume that and are not . You can check those cases separately.)  There are only two rows, so is singular when one row is a multiple of the other. Row 2 is a multiple of row 1 exactly when . Cross multiply, and this is the same as . So the rows are linearly independent exactly when !    Check that the formula works.  Multiply it by , and see if you get the identity matrix:    "
},
{
  "id": "ex-inverse-2x2",
  "level": "2",
  "url": "subsec-inverse-2x2.html#ex-inverse-2x2",
  "type": "Example",
  "number": "5.3.21",
  "title": "Using the Formula.",
  "body": " Using the Formula   Find the inverse of , if it exists.    Step 1: Check if it is invertible  Compute . Is invertible?  . This is not , so is invertible!    Step 2: Find the inverse  Use the formula to find .   To check your answer, multiply it by . You should get !   "
},
{
  "id": "ex-singular-2x2",
  "level": "2",
  "url": "subsec-inverse-2x2.html#ex-singular-2x2",
  "type": "Example",
  "number": "5.3.22",
  "title": "When There is No Inverse.",
  "body": " When There is No Inverse   Find the inverse of , if it exists.    Compute .  , so is singular . If you tried to use the formula, you would be dividing by !    What are two other ways to see that is singular?  The second row is times the first row, so the rows are linearly dependent. The second column is also times the first column, so the columns are linearly dependent. Either one tells us that the rank is less than .   "
},
{
  "id": "subsec-solving-inverse",
  "level": "1",
  "url": "subsec-solving-inverse.html",
  "type": "Subsection",
  "number": "5.3.4",
  "title": "Solving Systems with the Inverse",
  "body": " Solving Systems with the Inverse  A big application of inverse matrices is that they let us easily solve linear systems! If is invertible, then always has a unique solution, and we know exactly what it is.    Watch this first. The notes from the video are typed up below.      Invertible Means a Unique Solution  An matrix is invertible if and only if, for every in , the equation is consistent and has a unique solution.    Why is This True?   We already know that is invertible exactly when is onto and one-to-one. We just have to translate that!    What does onto mean for ?  Onto means that for every , there is an where . But is just . So always has a solution, which means it is consistent .    What does one-to-one mean for ?  One-to-one means that each output has a unique input . So when has a solution, it is unique .     The Solution  If is invertible, then the unique solution to is    To see why, multiply both sides of by  on the left : The cancels out the !   Order Matters!  The solution is , not  . We multiplied by on the left on one side, so we have to do it on the left on the other side too. In fact, when , the product isn't even defined, because is and is !    Solving a System   Solve , given that .    We're not even given , but that doesn't matter, because we already know !       Summary of Main Ideas    If is invertible, then has the unique solution .  Multiply by on the left .  Once you know , you can solve for as many different 's as you want, just by multiplying!       "
},
{
  "id": "video-subsec-solving-inverse",
  "level": "2",
  "url": "subsec-solving-inverse.html#video-subsec-solving-inverse",
  "type": "Figure",
  "number": "5.3.23",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-invertible-unique",
  "level": "2",
  "url": "subsec-solving-inverse.html#thm-invertible-unique",
  "type": "Theorem",
  "number": "5.3.24",
  "title": "Invertible Means a Unique Solution.",
  "body": " Invertible Means a Unique Solution  An matrix is invertible if and only if, for every in , the equation is consistent and has a unique solution.  "
},
{
  "id": "ex-translate-onto",
  "level": "2",
  "url": "subsec-solving-inverse.html#ex-translate-onto",
  "type": "Example",
  "number": "5.3.25",
  "title": "Why is This True?",
  "body": " Why is This True?   We already know that is invertible exactly when is onto and one-to-one. We just have to translate that!    What does onto mean for ?  Onto means that for every , there is an where . But is just . So always has a solution, which means it is consistent .    What does one-to-one mean for ?  One-to-one means that each output has a unique input . So when has a solution, it is unique .   "
},
{
  "id": "thm-solution-inverse",
  "level": "2",
  "url": "subsec-solving-inverse.html#thm-solution-inverse",
  "type": "Theorem",
  "number": "5.3.26",
  "title": "The Solution.",
  "body": " The Solution  If is invertible, then the unique solution to is   "
},
{
  "id": "warn-inverse-left",
  "level": "2",
  "url": "subsec-solving-inverse.html#warn-inverse-left",
  "type": "Warning",
  "number": "5.3.27",
  "title": "Order Matters!",
  "body": " Order Matters!  The solution is , not  . We multiplied by on the left on one side, so we have to do it on the left on the other side too. In fact, when , the product isn't even defined, because is and is !  "
},
{
  "id": "ex-solve-with-inverse",
  "level": "2",
  "url": "subsec-solving-inverse.html#ex-solve-with-inverse",
  "type": "Example",
  "number": "5.3.28",
  "title": "Solving a System.",
  "body": " Solving a System   Solve , given that .    We're not even given , but that doesn't matter, because we already know !    "
},
{
  "id": "subsec-imt",
  "level": "1",
  "url": "subsec-imt.html",
  "type": "Subsection",
  "number": "5.3.5",
  "title": "The Invertible Matrix Theorem",
  "body": " The Invertible Matrix Theorem  We list things that are equivalent to being invertible. It may seem overwhelming the first time you see this list. However, the more you can connect the statements, the stronger your understanding will become!    Watch this first. The notes from the video are typed up below.     This is one of the most fundamental theorems in linear algebra, and it's really just a summary of things we already know.   The Invertible Matrix Theorem  Suppose is an matrix, and is defined by . Then the following are all equivalent to being invertible: is onto. For all in , is consistent. Solutions to are unique. is one-to-one. The columns of are linearly independent. There is a pivot in every column. is invertible. The rows of are linearly independent. There is a pivot in every row. The reduced echelon form of is .   Remember what equivalent means. If one of these is true, then they are all true! And if one of them is false, then they are all false, and is singular.  Don't try to memorize this as a list of random things. Many of them are saying the same thing, but with different vocabulary. Here is how they group together. Try to explain each group on your own before you look!   Connecting the Dots   For each group, why do the statements all say the same thing?    Statements 1, 2, and 3  Rank, onto, and always consistent  Onto means that the range fills up all of , so the rank is . It also means that every gets mapped to, which is the same as always being consistent.    Statements 4, 5, and 6  Nullity, unique solutions, and one-to-one  One-to-one means that each output has a unique input , so solutions to are unique. That happens exactly when only the zero vector gets sent to the zero vector, which means the nullity is . And the rank-nullity theorem connects this group to the first group!    Statements 7 and 8  The columns  The columns are linearly independent exactly when there is a pivot in every column. There are columns, so that is the same as the rank being .    Statements 9, 10, and 11  The transpose and the rows  has the same rank as , so one is invertible exactly when the other one is. The rows of are the columns of , so we get the same statements as the last group, but with rows!    Statement 12  The identity matrix  There is a pivot in every row and in every column. In reduced echelon form, the only way that can happen is if the matrix is !      Summary of Main Ideas    For a square matrix, all statements are true, or all of them are false.  You only need to check one of them to know if a matrix is invertible. Pick the easiest one!  Practice connecting the statements to each other. It will help you a lot more than memorizing the list.       "
},
{
  "id": "video-subsec-imt",
  "level": "2",
  "url": "subsec-imt.html#video-subsec-imt",
  "type": "Figure",
  "number": "5.3.29",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-imt",
  "level": "2",
  "url": "subsec-imt.html#thm-imt",
  "type": "Theorem",
  "number": "5.3.30",
  "title": "The Invertible Matrix Theorem.",
  "body": " The Invertible Matrix Theorem  Suppose is an matrix, and is defined by . Then the following are all equivalent to being invertible: is onto. For all in , is consistent. Solutions to are unique. is one-to-one. The columns of are linearly independent. There is a pivot in every column. is invertible. The rows of are linearly independent. There is a pivot in every row. The reduced echelon form of is .  "
},
{
  "id": "ex-imt-groups",
  "level": "2",
  "url": "subsec-imt.html#ex-imt-groups",
  "type": "Example",
  "number": "5.3.31",
  "title": "Connecting the Dots.",
  "body": " Connecting the Dots   For each group, why do the statements all say the same thing?    Statements 1, 2, and 3  Rank, onto, and always consistent  Onto means that the range fills up all of , so the rank is . It also means that every gets mapped to, which is the same as always being consistent.    Statements 4, 5, and 6  Nullity, unique solutions, and one-to-one  One-to-one means that each output has a unique input , so solutions to are unique. That happens exactly when only the zero vector gets sent to the zero vector, which means the nullity is . And the rank-nullity theorem connects this group to the first group!    Statements 7 and 8  The columns  The columns are linearly independent exactly when there is a pivot in every column. There are columns, so that is the same as the rank being .    Statements 9, 10, and 11  The transpose and the rows  has the same rank as , so one is invertible exactly when the other one is. The rows of are the columns of , so we get the same statements as the last group, but with rows!    Statement 12  The identity matrix  There is a pivot in every row and in every column. In reduced echelon form, the only way that can happen is if the matrix is !   "
},
{
  "id": "practice-5-3",
  "level": "1",
  "url": "practice-5-3.html",
  "type": "Exercises",
  "number": "5.3.6",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Rank, Rows, and Columns   Suppose is a matrix with rank .    What are the dimensions of the null space, the column space, and the row space of ?  The column space and the row space both have dimension , which is the rank. There are columns, so the null space has dimension .    What are the dimensions of the null space, the column space, and the row space of ?  is , and its rank is also . So the column space and row space both have dimension . There are only columns now, so the null space has dimension .    Do the rows of form a linearly independent set? Do the columns?  There are rows, and the rank is , so the rows are linearly independent . There are columns, but the rank is only , so the columns are linearly dependent .     Invertible or Singular?   Determine whether each matrix is invertible or singular.     Singular. There is a row of all zeros, so the rows are linearly dependent.     Invertible! It's already in echelon form, and there are pivots. The rank is , and the matrix is .     Singular. Row 3 is times row 2, so the rows are linearly dependent. (You could also say that the second column is times the first.)     Three Reasons It is Singular   Justify why is singular in three different ways, using the invertible matrix theorem.    Find a so that has no solution.   is a linear combination of and , and these are on the same line. So pick any vector that is not on that line, like . Then is inconsistent, so is singular (statement 3).    Find a so that has infinitely many solutions.  Try , because then we know that it's consistent: Using : There is a free variable, so there are infinitely many solutions. The solutions are not unique, so is singular (statement 5).    Look at the columns.  , so the columns are linearly dependent. So is singular (statement 7).     Using the 2x2 Formula to Solve a System   Consider the system     Write it as , and find .  We have and . Since ,     Use to solve the system.   So and . You can check it in the original equations!        "
},
{
  "id": "prac-5-3-rank-7",
  "level": "2",
  "url": "practice-5-3.html#prac-5-3-rank-7",
  "type": "Exercise",
  "number": "5.3.6.1",
  "title": "Rank, Rows, and Columns.",
  "body": " Rank, Rows, and Columns   Suppose is a matrix with rank .    What are the dimensions of the null space, the column space, and the row space of ?  The column space and the row space both have dimension , which is the rank. There are columns, so the null space has dimension .    What are the dimensions of the null space, the column space, and the row space of ?  is , and its rank is also . So the column space and row space both have dimension . There are only columns now, so the null space has dimension .    Do the rows of form a linearly independent set? Do the columns?  There are rows, and the rank is , so the rows are linearly independent . There are columns, but the rank is only , so the columns are linearly dependent .   "
},
{
  "id": "prac-5-3-invertible",
  "level": "2",
  "url": "practice-5-3.html#prac-5-3-invertible",
  "type": "Exercise",
  "number": "5.3.6.2",
  "title": "Invertible or Singular?",
  "body": " Invertible or Singular?   Determine whether each matrix is invertible or singular.     Singular. There is a row of all zeros, so the rows are linearly dependent.     Invertible! It's already in echelon form, and there are pivots. The rank is , and the matrix is .     Singular. Row 3 is times row 2, so the rows are linearly dependent. (You could also say that the second column is times the first.)   "
},
{
  "id": "prac-5-3-three-reasons",
  "level": "2",
  "url": "practice-5-3.html#prac-5-3-three-reasons",
  "type": "Exercise",
  "number": "5.3.6.3",
  "title": "Three Reasons It is Singular.",
  "body": " Three Reasons It is Singular   Justify why is singular in three different ways, using the invertible matrix theorem.    Find a so that has no solution.   is a linear combination of and , and these are on the same line. So pick any vector that is not on that line, like . Then is inconsistent, so is singular (statement 3).    Find a so that has infinitely many solutions.  Try , because then we know that it's consistent: Using : There is a free variable, so there are infinitely many solutions. The solutions are not unique, so is singular (statement 5).    Look at the columns.  , so the columns are linearly dependent. So is singular (statement 7).   "
},
{
  "id": "prac-5-3-solve",
  "level": "2",
  "url": "practice-5-3.html#prac-5-3-solve",
  "type": "Exercise",
  "number": "5.3.6.4",
  "title": "Using the 2x2 Formula to Solve a System.",
  "body": " Using the 2x2 Formula to Solve a System   Consider the system     Write it as , and find .  We have and . Since ,     Use to solve the system.   So and . You can check it in the original equations!   "
},
{
  "id": "homework-5-3",
  "level": "1",
  "url": "homework-5-3.html",
  "type": "Exercises",
  "number": "5.3.7",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Rows, Columns, and Rank   These are quick concept checks about the row space and the rank of the transpose.    Suppose you have a matrix with rank . State the dimension of each of the following: the null space, the column space, and the row space.  The null space has dimension , and the column space and row space both have dimension .    Suppose is a matrix with rank . How many rows and columns does have? What is the rank and nullity of ?  has rows and columns. The rank is , and the nullity is .    Suppose the rank of a matrix is . Do the rows form a linearly independent or dependent set?  Dependent    Suppose the rank of a matrix is . Do the rows form a linearly independent or dependent set?  Independent    What is the largest possible rank of a matrix? Of a matrix?  , and     Invertible or Singular?   Determine whether each matrix is singular. Justify your reasoning. (You can look at the rank, whether the columns are linearly independent, or whether the rows are linearly independent.)     Singular     Singular     Invertible     Six Reasons It is Singular   We saw that projecting onto the -axis is not an invertible linear transformation. So the standard matrix is singular. In this question, you are going to give separate arguments for why the matrix is singular. In each part, begin by answering the question. Then state what your answer implies about invertibility, by the invertible matrix theorem.    State the rank of .  The rank is .    Find a so that has no solution.  (Other answers are possible. Any vector with a nonzero second component works.)    Find a so that has infinitely many solutions.  (Other answers are possible. Any vector with a in the second component works.)    Determine whether the columns are linearly independent or dependent, and justify why.  Dependent    Determine whether the rows are linearly independent or dependent, and justify why.  Dependent    Does the reduced echelon form equal ?  No     Solving with the Inverse   Let .    Find .     Use to solve .     Use to solve .      True or False   Suppose is an matrix. Determine whether each statement is true or false. Explain why in a sentence or two.    If is invertible, then is consistent for every in .  True    If the reduced echelon form of has a row of zeros, then is invertible.  False    If is singular, then is singular.  True        "
},
{
  "id": "hw-5-3-rank-concepts",
  "level": "2",
  "url": "homework-5-3.html#hw-5-3-rank-concepts",
  "type": "Exercise",
  "number": "5.3.7.1",
  "title": "Rows, Columns, and Rank.",
  "body": " Rows, Columns, and Rank   These are quick concept checks about the row space and the rank of the transpose.    Suppose you have a matrix with rank . State the dimension of each of the following: the null space, the column space, and the row space.  The null space has dimension , and the column space and row space both have dimension .    Suppose is a matrix with rank . How many rows and columns does have? What is the rank and nullity of ?  has rows and columns. The rank is , and the nullity is .    Suppose the rank of a matrix is . Do the rows form a linearly independent or dependent set?  Dependent    Suppose the rank of a matrix is . Do the rows form a linearly independent or dependent set?  Independent    What is the largest possible rank of a matrix? Of a matrix?  , and   "
},
{
  "id": "hw-5-3-singular",
  "level": "2",
  "url": "homework-5-3.html#hw-5-3-singular",
  "type": "Exercise",
  "number": "5.3.7.2",
  "title": "Invertible or Singular?",
  "body": " Invertible or Singular?   Determine whether each matrix is singular. Justify your reasoning. (You can look at the rank, whether the columns are linearly independent, or whether the rows are linearly independent.)     Singular     Singular     Invertible   "
},
{
  "id": "hw-5-3-six-reasons",
  "level": "2",
  "url": "homework-5-3.html#hw-5-3-six-reasons",
  "type": "Exercise",
  "number": "5.3.7.3",
  "title": "Six Reasons It is Singular.",
  "body": " Six Reasons It is Singular   We saw that projecting onto the -axis is not an invertible linear transformation. So the standard matrix is singular. In this question, you are going to give separate arguments for why the matrix is singular. In each part, begin by answering the question. Then state what your answer implies about invertibility, by the invertible matrix theorem.    State the rank of .  The rank is .    Find a so that has no solution.  (Other answers are possible. Any vector with a nonzero second component works.)    Find a so that has infinitely many solutions.  (Other answers are possible. Any vector with a in the second component works.)    Determine whether the columns are linearly independent or dependent, and justify why.  Dependent    Determine whether the rows are linearly independent or dependent, and justify why.  Dependent    Does the reduced echelon form equal ?  No   "
},
{
  "id": "hw-5-3-solve",
  "level": "2",
  "url": "homework-5-3.html#hw-5-3-solve",
  "type": "Exercise",
  "number": "5.3.7.4",
  "title": "Solving with the Inverse.",
  "body": " Solving with the Inverse   Let .    Find .     Use to solve .     Use to solve .    "
},
{
  "id": "hw-5-3-true-false",
  "level": "2",
  "url": "homework-5-3.html#hw-5-3-true-false",
  "type": "Exercise",
  "number": "5.3.7.5",
  "title": "True or False.",
  "body": " True or False   Suppose is an matrix. Determine whether each statement is true or false. Explain why in a sentence or two.    If is invertible, then is consistent for every in .  True    If the reduced echelon form of has a row of zeros, then is invertible.  False    If is singular, then is singular.  True   "
},
{
  "id": "subsec-elementary-matrices",
  "level": "1",
  "url": "subsec-elementary-matrices.html",
  "type": "Subsection",
  "number": "5.4.1",
  "title": "Elementary Matrices",
  "body": " Elementary Matrices  Elementary matrices are a fun topic! Each one corresponds to doing a single row operation. What's more, multiplying by an elementary matrix does that same row operation to any other matrix!    Watch this first. The notes from the video are typed up below.      Video correction: At 7:05, the second row of should be . So .   Elementary Matrix  An elementary matrix is a matrix that you get by performing a single elementary row operation on an identity matrix.   There are three types of row operations, so there are three types of elementary matrices. For each one, we do the same three things: Find the elementary matrix . See what does to a matrix . Find by undoing the row operation.    Row Swap   Use the row operation .    Step 1: Find the elementary matrix  Find by doing this row operation to .   Using : So .    Step 2: See what it does  Let . Compute . What happened to ?   Row 1 got swapped with row 2! This happens in general. Multiplying by on the left swaps the rows of any matrix.    Why does it swap the rows?  Look at the first row of , which is . What does it do when you multiply it by ?  The gets rid of row 1 of , and the pulls out row 2. So the first row of is row 2 of ! The second row of is , so it does the opposite. It pulls out row 1 of .    Step 3: Undo it  Find . How do you undo a swap?  Swap them back! So . In this case, it's the same as .  Why does this give us ? Remember that is just with its rows swapped. When we multiply by , it swaps them back, so we get again!     Row Scaling   Use the row operation .    Step 1: Find the elementary matrix  Find by doing this row operation to .     Step 2: See what it does  Let . Compute .   The first row stayed the same, and the second row got scaled by .    Step 3: Undo it  Find . How do you undo scaling by ?  Scale row 2 back by :      Row Replacement   Use the row operation .    Step 1: Find the elementary matrix  Find by doing this row operation to .   Using : So .    Step 2: See what it does  Let . Compute .   You can see the row operation happening in the second row!    Step 3: Undo it  Find . How do you undo subtracting times row 1?   Add  times row 1 back, using :      What Elementary Matrices Do  Suppose is an elementary matrix. Then is the matrix you get by doing the corresponding row operation to . is always invertible, and is the elementary matrix that undoes the row operation.      Summary of Main Ideas    To get an elementary matrix, do one row operation to the identity matrix.  Multiplying by on the left does that row operation!  To find , just undo the row operation. You don't need a formula.       "
},
{
  "id": "video-subsec-elementary-matrices",
  "level": "2",
  "url": "subsec-elementary-matrices.html#video-subsec-elementary-matrices",
  "type": "Figure",
  "number": "5.4.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-elementary-matrix",
  "level": "2",
  "url": "subsec-elementary-matrices.html#def-elementary-matrix",
  "type": "Definition",
  "number": "5.4.2",
  "title": "Elementary Matrix.",
  "body": " Elementary Matrix  An elementary matrix is a matrix that you get by performing a single elementary row operation on an identity matrix.  "
},
{
  "id": "ex-elementary-swap",
  "level": "2",
  "url": "subsec-elementary-matrices.html#ex-elementary-swap",
  "type": "Example",
  "number": "5.4.3",
  "title": "Row Swap.",
  "body": " Row Swap   Use the row operation .    Step 1: Find the elementary matrix  Find by doing this row operation to .   Using : So .    Step 2: See what it does  Let . Compute . What happened to ?   Row 1 got swapped with row 2! This happens in general. Multiplying by on the left swaps the rows of any matrix.    Why does it swap the rows?  Look at the first row of , which is . What does it do when you multiply it by ?  The gets rid of row 1 of , and the pulls out row 2. So the first row of is row 2 of ! The second row of is , so it does the opposite. It pulls out row 1 of .    Step 3: Undo it  Find . How do you undo a swap?  Swap them back! So . In this case, it's the same as .  Why does this give us ? Remember that is just with its rows swapped. When we multiply by , it swaps them back, so we get again!   "
},
{
  "id": "ex-elementary-scale",
  "level": "2",
  "url": "subsec-elementary-matrices.html#ex-elementary-scale",
  "type": "Example",
  "number": "5.4.4",
  "title": "Row Scaling.",
  "body": " Row Scaling   Use the row operation .    Step 1: Find the elementary matrix  Find by doing this row operation to .     Step 2: See what it does  Let . Compute .   The first row stayed the same, and the second row got scaled by .    Step 3: Undo it  Find . How do you undo scaling by ?  Scale row 2 back by :    "
},
{
  "id": "ex-elementary-replacement",
  "level": "2",
  "url": "subsec-elementary-matrices.html#ex-elementary-replacement",
  "type": "Example",
  "number": "5.4.5",
  "title": "Row Replacement.",
  "body": " Row Replacement   Use the row operation .    Step 1: Find the elementary matrix  Find by doing this row operation to .   Using : So .    Step 2: See what it does  Let . Compute .   You can see the row operation happening in the second row!    Step 3: Undo it  Find . How do you undo subtracting times row 1?   Add  times row 1 back, using :    "
},
{
  "id": "fact-elementary",
  "level": "2",
  "url": "subsec-elementary-matrices.html#fact-elementary",
  "type": "Fact",
  "number": "5.4.6",
  "title": "What Elementary Matrices Do.",
  "body": " What Elementary Matrices Do  Suppose is an elementary matrix. Then is the matrix you get by doing the corresponding row operation to . is always invertible, and is the elementary matrix that undoes the row operation.   "
},
{
  "id": "subsec-computing-inverse",
  "level": "1",
  "url": "subsec-computing-inverse.html",
  "type": "Subsection",
  "number": "5.4.2",
  "title": "Computing the Inverse of a Matrix",
  "body": " Computing the Inverse of a Matrix  Now we can find the inverse of a bigger matrix! First we do it with a product of elementary matrices. Then we use that idea to find a much more efficient way.    Watch this first. The notes from the video are typed up below.     If is invertible, then we can use row operations to reduce it to the identity matrix. Each row operation corresponds to multiplying by an elementary matrix on the left. The first one gives us , then the next one gives us , and we keep going until we get to : We can put the parentheses wherever we want, because matrix multiplication is associative. But is the unique matrix that satisfies . So the thing in the parentheses has to be !   The Inverse as a Product  Suppose are the elementary matrices for the row operations that reduce to , in order. Then Notice that is on the right , because it goes first.    Method 1: A Product of Elementary Matrices   Let . Write as a product of elementary matrices.    Step 1: Row reduce  Reduce to , and keep track of each row operation.   Using : Using : Using : Using :     Step 2: Find the elementary matrices  Do each row operation to the identity matrix to get the elementary matrices.       Step 3: Put them in order  Write as a product. What order do they go in?  The first one goes on the right: To get the actual matrix, we would have to multiply all four of these together. That's a little too tedious to do by hand!    Is there a more efficient way? Yes! Think about what really means. Start with , which is the first row operation done to . Multiplying by does the second row operation to that matrix, and so on. So the product is just what you get when you do all of the row operations to the identity matrix!   A Dependable Way to Find the Inverse  Suppose is an matrix. Write and next to each other: . Use row operations to reduce the left side to . Do the same row operations to the right side! When you are done, the right side is the inverse: . If you can't reduce the left side to , then is singular.    Method 2: The Faster Way   Find the inverse of . This is the same matrix as before!    Step 1: Row reduce  Reduce until the left side is .   Using : Using : Using : Using :     Step 2: Read off the inverse  What is ?  It's on the right side! You can check it by multiplying by .      Summary of Main Ideas    , where the 's are the elementary matrices that reduce to .  The faster way is to reduce to .  For a matrix, you can still use the formula!       "
},
{
  "id": "video-subsec-computing-inverse",
  "level": "2",
  "url": "subsec-computing-inverse.html#video-subsec-computing-inverse",
  "type": "Figure",
  "number": "5.4.7",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-inverse-elementary",
  "level": "2",
  "url": "subsec-computing-inverse.html#thm-inverse-elementary",
  "type": "Theorem",
  "number": "5.4.8",
  "title": "The Inverse as a Product.",
  "body": " The Inverse as a Product  Suppose are the elementary matrices for the row operations that reduce to , in order. Then Notice that is on the right , because it goes first.  "
},
{
  "id": "ex-inverse-product",
  "level": "2",
  "url": "subsec-computing-inverse.html#ex-inverse-product",
  "type": "Example",
  "number": "5.4.9",
  "title": "Method 1: A Product of Elementary Matrices.",
  "body": " Method 1: A Product of Elementary Matrices   Let . Write as a product of elementary matrices.    Step 1: Row reduce  Reduce to , and keep track of each row operation.   Using : Using : Using : Using :     Step 2: Find the elementary matrices  Do each row operation to the identity matrix to get the elementary matrices.       Step 3: Put them in order  Write as a product. What order do they go in?  The first one goes on the right: To get the actual matrix, we would have to multiply all four of these together. That's a little too tedious to do by hand!   "
},
{
  "id": "alg-inverse",
  "level": "2",
  "url": "subsec-computing-inverse.html#alg-inverse",
  "type": "Algorithm",
  "number": "5.4.10",
  "title": "A Dependable Way to Find the Inverse.",
  "body": " A Dependable Way to Find the Inverse  Suppose is an matrix. Write and next to each other: . Use row operations to reduce the left side to . Do the same row operations to the right side! When you are done, the right side is the inverse: . If you can't reduce the left side to , then is singular.  "
},
{
  "id": "ex-inverse-faster",
  "level": "2",
  "url": "subsec-computing-inverse.html#ex-inverse-faster",
  "type": "Example",
  "number": "5.4.11",
  "title": "Method 2: The Faster Way.",
  "body": " Method 2: The Faster Way   Find the inverse of . This is the same matrix as before!    Step 1: Row reduce  Reduce until the left side is .   Using : Using : Using : Using :     Step 2: Read off the inverse  What is ?  It's on the right side! You can check it by multiplying by .   "
},
{
  "id": "practice-5-4",
  "level": "1",
  "url": "practice-5-4.html",
  "type": "Exercises",
  "number": "5.4.3",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Finding an Inverse Both Ways   Suppose .    Perform row operations to reduce to , and keep track of the corresponding elementary matrices.   Using : Using : Using : Using : The elementary matrices are     Write out the appropriate product to determine . You can leave your answer as a product.  . The first one goes on the right!    Now find the faster way.  Use the same row operations on : Using : Using : Using : Using : So .     Undoing Elementary Matrices   Each matrix is an elementary matrix. State the row operation, and then find the inverse.     The row operation is . To undo it, use , so .     The row operation is . To undo it, swap them back, so .        "
},
{
  "id": "prac-5-4-both-ways",
  "level": "2",
  "url": "practice-5-4.html#prac-5-4-both-ways",
  "type": "Exercise",
  "number": "5.4.3.1",
  "title": "Finding an Inverse Both Ways.",
  "body": " Finding an Inverse Both Ways   Suppose .    Perform row operations to reduce to , and keep track of the corresponding elementary matrices.   Using : Using : Using : Using : The elementary matrices are     Write out the appropriate product to determine . You can leave your answer as a product.  . The first one goes on the right!    Now find the faster way.  Use the same row operations on : Using : Using : Using : Using : So .   "
},
{
  "id": "prac-5-4-undo",
  "level": "2",
  "url": "practice-5-4.html#prac-5-4-undo",
  "type": "Exercise",
  "number": "5.4.3.2",
  "title": "Undoing Elementary Matrices.",
  "body": " Undoing Elementary Matrices   Each matrix is an elementary matrix. State the row operation, and then find the inverse.     The row operation is . To undo it, use , so .     The row operation is . To undo it, swap them back, so .   "
},
{
  "id": "homework-5-4",
  "level": "1",
  "url": "homework-5-4.html",
  "type": "Exercises",
  "number": "5.4.4",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Elementary Matrices   Suppose . For each row operation, determine the corresponding elementary matrix . Then compute , and verify that is the matrix that results in performing the row operation to .     and     and     and     The Inverse as a Product   Suppose .    Perform row operations to reduce to . Keep track of the corresponding elementary matrices,  One way is , then , then , which gives (Other answers are possible.)    Write out the appropriate product to determine . You can leave your answer as the product, and not actually compute it.  . (If you do compute it, you get .)     Computing an Inverse   Find the inverse of by reducing .      True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    Every elementary matrix is invertible.  True    The product of two elementary matrices is always an elementary matrix.  False        "
},
{
  "id": "hw-5-4-elementary",
  "level": "2",
  "url": "homework-5-4.html#hw-5-4-elementary",
  "type": "Exercise",
  "number": "5.4.4.1",
  "title": "Elementary Matrices.",
  "body": " Elementary Matrices   Suppose . For each row operation, determine the corresponding elementary matrix . Then compute , and verify that is the matrix that results in performing the row operation to .     and     and     and   "
},
{
  "id": "hw-5-4-product",
  "level": "2",
  "url": "homework-5-4.html#hw-5-4-product",
  "type": "Exercise",
  "number": "5.4.4.2",
  "title": "The Inverse as a Product.",
  "body": " The Inverse as a Product   Suppose .    Perform row operations to reduce to . Keep track of the corresponding elementary matrices,  One way is , then , then , which gives (Other answers are possible.)    Write out the appropriate product to determine . You can leave your answer as the product, and not actually compute it.  . (If you do compute it, you get .)   "
},
{
  "id": "hw-5-4-inverse",
  "level": "2",
  "url": "homework-5-4.html#hw-5-4-inverse",
  "type": "Exercise",
  "number": "5.4.4.3",
  "title": "Computing an Inverse.",
  "body": " Computing an Inverse   Find the inverse of by reducing .    "
},
{
  "id": "hw-5-4-true-false",
  "level": "2",
  "url": "homework-5-4.html#hw-5-4-true-false",
  "type": "Exercise",
  "number": "5.4.4.4",
  "title": "True or False.",
  "body": " True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    Every elementary matrix is invertible.  True    The product of two elementary matrices is always an elementary matrix.  False   "
},
{
  "id": "subsec-determinant-idea",
  "level": "1",
  "url": "subsec-determinant-idea.html",
  "type": "Subsection",
  "number": "6.1.1",
  "title": "The Idea of Determinants",
  "body": " The Idea of Determinants  Before we learn any formulas, we want to understand what a determinant means . If you end up using determinants in the future, understanding the meaning and properties is much more important than being able to do the computation!    Watch this first. The notes from the video are typed up below.     Let's start by seeing how a linear transformation changes area. We watch the unit square, which has area .   How Does the Area Change?   How does change area, where ?    This is a horizontal stretch by a factor of . The square becomes a rectangle with width and height , so the new area is .   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: a rectangle with sides T(e1) = (5, 0) and T(e2) = (0, 1), which has area 5.   So scales areas by a factor of . Because it's a linear transformation, it also scales the area of any other shape by that same factor of !     What if There is a Negative?   How does change area, where ?    Now stretches vectors horizontally by , and then reflects them over the -axis. The new area is still , but the picture got flipped over.   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: a rectangle on the left side of the y-axis with sides T(e1) = (-5, 0) and T(e2) = (0, 1), which has area 5.     We say that the orientation is reversed. We're not going to formally define this, but you can see what's happening. At first, you rotate  counterclockwise to get to . After the transformation, you have to rotate  clockwise to get to . When the orientation is reversed, we say that the signed area is negative. So this transformation changes signed area by a factor of .   The Informal Meaning of a Determinant  Suppose is an matrix. The determinant of measures how signed area (or volume) is changed under the transformation . We write it as .   So and . We will learn how to compute determinants more systematically later. Right now, we're just looking at the main idea!   Finding Determinants by Looking at the Unit Square   Figure out what each determinant should be. Does the area change? Does the orientation change?    , which scales horizontally by and vertically by  The square becomes a rectangle with width and height , so the area is . Nothing got flipped, so the orientation is preserved. The determinant is .   Before: the unit square. After: a rectangle with sides T(e1) = (2, 0) and T(e2) = (0, 3), which has area 6.     , which rotates counterclockwise by  We're just rotating the square, so the area is still , and the orientation is preserved. The determinant is .   Before: the unit square. After: the same square rotated by 45 degrees, with the same area.     , which projects onto the -axis  The whole square becomes a line segment. It has no height, so the area is . The determinant is .   Before: the unit square. After: only a line segment along the x-axis, which has no area.      When Things Collapse  Suppose is a matrix. If , then the range is only a line or a point, which has no area. So .    Try it! This is the same unit square from before, but now it also tells you the signed area. Can you make the determinant negative? Can you make it ? Then try a shear. What do you notice?   3Blue1Brown has a great video on the determinant that shows this same idea. It's optional, but it's really worth watching!    Summary of Main Ideas    The determinant measures how signed area (or volume) changes under a linear transformation.  The determinant is negative when the orientation is reversed.  If everything collapses to a line or a point, the determinant is .       "
},
{
  "id": "video-subsec-determinant-idea",
  "level": "2",
  "url": "subsec-determinant-idea.html#video-subsec-determinant-idea",
  "type": "Figure",
  "number": "6.1.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-area-5",
  "level": "2",
  "url": "subsec-determinant-idea.html#ex-area-5",
  "type": "Example",
  "number": "6.1.2",
  "title": "How Does the Area Change?",
  "body": " How Does the Area Change?   How does change area, where ?    This is a horizontal stretch by a factor of . The square becomes a rectangle with width and height , so the new area is .   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: a rectangle with sides T(e1) = (5, 0) and T(e2) = (0, 1), which has area 5.   So scales areas by a factor of . Because it's a linear transformation, it also scales the area of any other shape by that same factor of !   "
},
{
  "id": "ex-area-neg-5",
  "level": "2",
  "url": "subsec-determinant-idea.html#ex-area-neg-5",
  "type": "Example",
  "number": "6.1.3",
  "title": "What if There is a Negative?",
  "body": " What if There is a Negative?   How does change area, where ?    Now stretches vectors horizontally by , and then reflects them over the -axis. The new area is still , but the picture got flipped over.   Before: the unit square with sides e1 = (1, 0) and e2 = (0, 1). After: a rectangle on the left side of the y-axis with sides T(e1) = (-5, 0) and T(e2) = (0, 1), which has area 5.    "
},
{
  "id": "subsec-determinant-idea-7",
  "level": "2",
  "url": "subsec-determinant-idea.html#subsec-determinant-idea-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "orientation signed area "
},
{
  "id": "def-determinant-informal",
  "level": "2",
  "url": "subsec-determinant-idea.html#def-determinant-informal",
  "type": "Definition",
  "number": "6.1.4",
  "title": "The Informal Meaning of a Determinant.",
  "body": " The Informal Meaning of a Determinant  Suppose is an matrix. The determinant of measures how signed area (or volume) is changed under the transformation . We write it as .  "
},
{
  "id": "ex-det-inspect",
  "level": "2",
  "url": "subsec-determinant-idea.html#ex-det-inspect",
  "type": "Example",
  "number": "6.1.5",
  "title": "Finding Determinants by Looking at the Unit Square.",
  "body": " Finding Determinants by Looking at the Unit Square   Figure out what each determinant should be. Does the area change? Does the orientation change?    , which scales horizontally by and vertically by  The square becomes a rectangle with width and height , so the area is . Nothing got flipped, so the orientation is preserved. The determinant is .   Before: the unit square. After: a rectangle with sides T(e1) = (2, 0) and T(e2) = (0, 3), which has area 6.     , which rotates counterclockwise by  We're just rotating the square, so the area is still , and the orientation is preserved. The determinant is .   Before: the unit square. After: the same square rotated by 45 degrees, with the same area.     , which projects onto the -axis  The whole square becomes a line segment. It has no height, so the area is . The determinant is .   Before: the unit square. After: only a line segment along the x-axis, which has no area.    "
},
{
  "id": "fact-det-collapse",
  "level": "2",
  "url": "subsec-determinant-idea.html#fact-det-collapse",
  "type": "Fact",
  "number": "6.1.6",
  "title": "When Things Collapse.",
  "body": " When Things Collapse  Suppose is a matrix. If , then the range is only a line or a point, which has no area. So .  "
},
{
  "id": "subsec-determinant-higher",
  "level": "1",
  "url": "subsec-determinant-higher.html",
  "type": "Subsection",
  "number": "6.1.2",
  "title": "The Idea of Determinants in Higher Dimensions",
  "body": " The Idea of Determinants in Higher Dimensions  What about bigger matrices? For matrices, we look at how the volume of the unit cube changes. This is still a bit informal, but it gets at the heart of what a determinant means!    Watch this first. The notes from the video are typed up below.      For matrices, the determinant measures how signed volume is changed. For matrices, the determinant measures how signed -volume is changed.   Hold up, what is -volume? In , volume measures the size of a three-dimensional object. In , we would be measuring the size of a four-dimensional object, and it's not really clear what that means! So here is what we actually do. We use area and volume in and to figure out what a determinant should be. Then we generalize the formula to higher dimensions, and this defines  -volume!   When Things Collapse (Again)  Suppose is an matrix. If , then collapses vectors, so the dimension is reduced. This means that .    Finding Determinants by Looking at the Unit Cube   Figure out what each determinant should be. It helps to see what the matrix does to a vector .     Nothing changes! The volume of the unit cube is still , and the orientation is preserved. So .      This projects everything onto the -plane. The cube gets squished down into a square with no height, so the volume is . The determinant is .  There's an even easier argument. The rank is , which is less than , so the determinant has to be !      The height gets scaled by , so the volume is . The determinant is .   Before: the unit cube, with volume 1. After: a box that is 1 by 1 by 4, with volume 4.       The cube gets scaled in all three directions, so the volume is . The determinant is .   Before: the unit cube, with volume 1. After: a box that is 2 by 3 by 4, with volume 24.       Summary of Main Ideas    For a matrix, the determinant measures how signed volume changes.  , because the identity matrix doesn't change anything.  If the rank is less than , then the determinant is .       "
},
{
  "id": "video-subsec-determinant-higher",
  "level": "2",
  "url": "subsec-determinant-higher.html#video-subsec-determinant-higher",
  "type": "Figure",
  "number": "6.1.7",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "fact-det-collapse-n",
  "level": "2",
  "url": "subsec-determinant-higher.html#fact-det-collapse-n",
  "type": "Fact",
  "number": "6.1.8",
  "title": "When Things Collapse (Again).",
  "body": " When Things Collapse (Again)  Suppose is an matrix. If , then collapses vectors, so the dimension is reduced. This means that .  "
},
{
  "id": "ex-det-3x3-inspect",
  "level": "2",
  "url": "subsec-determinant-higher.html#ex-det-3x3-inspect",
  "type": "Example",
  "number": "6.1.9",
  "title": "Finding Determinants by Looking at the Unit Cube.",
  "body": " Finding Determinants by Looking at the Unit Cube   Figure out what each determinant should be. It helps to see what the matrix does to a vector .     Nothing changes! The volume of the unit cube is still , and the orientation is preserved. So .      This projects everything onto the -plane. The cube gets squished down into a square with no height, so the volume is . The determinant is .  There's an even easier argument. The rank is , which is less than , so the determinant has to be !      The height gets scaled by , so the volume is . The determinant is .   Before: the unit cube, with volume 1. After: a box that is 1 by 1 by 4, with volume 4.       The cube gets scaled in all three directions, so the volume is . The determinant is .   Before: the unit cube, with volume 1. After: a box that is 2 by 3 by 4, with volume 24.    "
},
{
  "id": "subsec-determinant-2x2",
  "level": "1",
  "url": "subsec-determinant-2x2.html",
  "type": "Subsection",
  "number": "6.1.3",
  "title": "The Determinant Formula for 2x2 Matrices",
  "body": " The Determinant Formula for 2x2 Matrices  Now we learn a formula! We also see a really useful connection: the determinant tells us if a matrix is invertible.    Watch this first. The notes from the video are typed up below.      The Determinant of a 2x2 Matrix  The determinant of is The straight bars around the matrix are another way to write the determinant.   We're not going to go through why this is the formula, but it really does measure how signed area changes. There are a lot of resources you can look up if you're interested in the derivation!   The Determinant and Invertibility   is equivalent to being singular . is equivalent to being invertible .    This makes sense! If , then things collapse, so the rank is less than . And we know that means is singular.   Computing Determinants   Compute the determinant of each matrix. Then determine if the matrix is invertible.     Multiply along the diagonal that goes from left to right, and then subtract the product along the other diagonal: The determinant is , so the matrix is singular .      This is not , so the matrix is invertible .    Something about this formula should look a little bit familiar! In , we learned that We were dividing by the determinant this whole time! The inverse doesn't exist when , which is exactly when .    Summary of Main Ideas     is invertible exactly when .  Straight bars mean the determinant. Square brackets mean the matrix.       "
},
{
  "id": "video-subsec-determinant-2x2",
  "level": "2",
  "url": "subsec-determinant-2x2.html#video-subsec-determinant-2x2",
  "type": "Figure",
  "number": "6.1.10",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-det-2x2",
  "level": "2",
  "url": "subsec-determinant-2x2.html#thm-det-2x2",
  "type": "Theorem",
  "number": "6.1.11",
  "title": "The Determinant of a 2x2 Matrix.",
  "body": " The Determinant of a 2x2 Matrix  The determinant of is The straight bars around the matrix are another way to write the determinant.  "
},
{
  "id": "fact-det-invertible-2x2",
  "level": "2",
  "url": "subsec-determinant-2x2.html#fact-det-invertible-2x2",
  "type": "Fact",
  "number": "6.1.12",
  "title": "The Determinant and Invertibility.",
  "body": " The Determinant and Invertibility   is equivalent to being singular . is equivalent to being invertible .   "
},
{
  "id": "ex-det-2x2",
  "level": "2",
  "url": "subsec-determinant-2x2.html#ex-det-2x2",
  "type": "Example",
  "number": "6.1.13",
  "title": "Computing Determinants.",
  "body": " Computing Determinants   Compute the determinant of each matrix. Then determine if the matrix is invertible.     Multiply along the diagonal that goes from left to right, and then subtract the product along the other diagonal: The determinant is , so the matrix is singular .      This is not , so the matrix is invertible .   "
},
{
  "id": "subsec-determinant-zero",
  "level": "1",
  "url": "subsec-determinant-zero.html",
  "type": "Subsection",
  "number": "6.1.4",
  "title": "When the Determinant is 0",
  "body": " When the Determinant is 0  We don't have a formula for bigger matrices yet. But we can already tell when a determinant is , and it connects to almost everything we've learned!    Watch this first. The notes from the video are typed up below.     When the determinant is , things collapse, and the dimension is reduced. That's the same as the rank being less than . And we already know a lot of things that are equivalent to that!   When the Determinant is 0  Suppose is an matrix. Then if and only if . As a consequence, is equivalent to each of these: is singular (not invertible). The rows are linearly dependent. The columns are linearly dependent.    So we get to add one more thing to the list in !   The Invertible Matrix Theorem, Continued  Suppose is an matrix. This is also equivalent to being invertible:     Finding a Determinant Without a Formula   Compute the determinant of each matrix. Look for something that tells you the matrix is singular!     Row 2 is times row 1, so the rows are linearly dependent. That means the matrix is singular, so the determinant is .     There is a row of all zeros, so the rows are linearly dependent. The matrix is singular, so the determinant is . Cool!      Summary of Main Ideas    means that is singular.  If the rows or columns are linearly dependent, then the determinant is . No computation needed!  is the 13th way to say that is invertible.       "
},
{
  "id": "video-subsec-determinant-zero",
  "level": "2",
  "url": "subsec-determinant-zero.html#video-subsec-determinant-zero",
  "type": "Figure",
  "number": "6.1.14",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-det-zero",
  "level": "2",
  "url": "subsec-determinant-zero.html#thm-det-zero",
  "type": "Theorem",
  "number": "6.1.15",
  "title": "When the Determinant is 0.",
  "body": " When the Determinant is 0  Suppose is an matrix. Then if and only if . As a consequence, is equivalent to each of these: is singular (not invertible). The rows are linearly dependent. The columns are linearly dependent.   "
},
{
  "id": "thm-imt-13",
  "level": "2",
  "url": "subsec-determinant-zero.html#thm-imt-13",
  "type": "Theorem",
  "number": "6.1.16",
  "title": "The Invertible Matrix Theorem, Continued.",
  "body": " The Invertible Matrix Theorem, Continued  Suppose is an matrix. This is also equivalent to being invertible:   "
},
{
  "id": "ex-det-zero",
  "level": "2",
  "url": "subsec-determinant-zero.html#ex-det-zero",
  "type": "Example",
  "number": "6.1.17",
  "title": "Finding a Determinant Without a Formula.",
  "body": " Finding a Determinant Without a Formula   Compute the determinant of each matrix. Look for something that tells you the matrix is singular!     Row 2 is times row 1, so the rows are linearly dependent. That means the matrix is singular, so the determinant is .     There is a row of all zeros, so the rows are linearly dependent. The matrix is singular, so the determinant is . Cool!   "
},
{
  "id": "practice-6-1",
  "level": "1",
  "url": "practice-6-1.html",
  "type": "Exercises",
  "number": "6.1.5",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    When is It Invertible?   Let .    Find the determinant of .     Find all values of for which is invertible.  We need the determinant to not be : So is invertible when and .     No Formula Needed!   Find each determinant without using a formula. Explain how you know!    , where is the standard matrix for the reflection over the -axis  The area of the unit square doesn't change, but the orientation is reversed. So the determinant is .     The third column is the sum of the first two, so the columns are linearly dependent. The determinant is .     Both sides of the unit square get scaled by , so the area is . The orientation is preserved, so the determinant is .        "
},
{
  "id": "prac-6-1-find-h",
  "level": "2",
  "url": "practice-6-1.html#prac-6-1-find-h",
  "type": "Exercise",
  "number": "6.1.5.1",
  "title": "When is It Invertible?",
  "body": " When is It Invertible?   Let .    Find the determinant of .     Find all values of for which is invertible.  We need the determinant to not be : So is invertible when and .   "
},
{
  "id": "prac-6-1-inspect",
  "level": "2",
  "url": "practice-6-1.html#prac-6-1-inspect",
  "type": "Exercise",
  "number": "6.1.5.2",
  "title": "No Formula Needed!",
  "body": " No Formula Needed!   Find each determinant without using a formula. Explain how you know!    , where is the standard matrix for the reflection over the -axis  The area of the unit square doesn't change, but the orientation is reversed. So the determinant is .     The third column is the sum of the first two, so the columns are linearly dependent. The determinant is .     Both sides of the unit square get scaled by , so the area is . The orientation is preserved, so the determinant is .   "
},
{
  "id": "homework-6-1",
  "level": "1",
  "url": "homework-6-1.html",
  "type": "Exercises",
  "number": "6.1.6",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    When is It Invertible?   Let .    Find the determinant of .     Find all values of for which is invertible.  and     Area and Orientation   Each matrix is a geometric transformation that we have seen before. Without using a formula, figure out what the determinant should be by describing what happens to the area and orientation of the unit square.                        "
},
{
  "id": "hw-6-1-find-h",
  "level": "2",
  "url": "homework-6-1.html#hw-6-1-find-h",
  "type": "Exercise",
  "number": "6.1.6.1",
  "title": "When is It Invertible?",
  "body": " When is It Invertible?   Let .    Find the determinant of .     Find all values of for which is invertible.  and   "
},
{
  "id": "hw-6-1-inspect",
  "level": "2",
  "url": "homework-6-1.html#hw-6-1-inspect",
  "type": "Exercise",
  "number": "6.1.6.2",
  "title": "Area and Orientation.",
  "body": " Area and Orientation   Each matrix is a geometric transformation that we have seen before. Without using a formula, figure out what the determinant should be by describing what happens to the area and orientation of the unit square.                   "
},
{
  "id": "subsec-determinant-elementary",
  "level": "1",
  "url": "subsec-determinant-elementary.html",
  "type": "Subsection",
  "number": "6.2.1",
  "title": "The Determinant of Elementary Matrices",
  "body": " The Determinant of Elementary Matrices  We figure out the determinant of each type of elementary matrix. We use areas and volumes in and to see why they make sense, and then we decide that they should be true in higher dimensions too.    Watch this first. The notes from the video are typed up below.      Determinants of Elementary Matrices  The determinant of the identity matrix is . The determinant of an elementary matrix depends on the type of row operation, as shown in the table.    The Determinant of Each Type of Elementary Matrix   Row operation Determinant Why?  Scale a row by One side gets scaled by .  Row swap The orientation is reversed.  Row replacement A shear keeps the same area.    We already saw why the determinant of the identity matrix is . Everything stays the same! Let's look at the other three.   Row Scaling   Find the determinant of each elementary matrix.     This scales the third row of by . We already did this one! The height of the unit cube gets scaled by , so the determinant is . In general, row scaling scales one of the 's, which scales the volume by the same amount.     This scales the third row of by , so the determinant is .    What does it mean when is negative? The volume gets scaled by , and the orientation is reversed. Put those together, and you get !   Row Swap   Find the determinant of each elementary matrix.     This swaps the rows of . So goes where was, and goes where was. The area stays the same, but the orientation is reversed. The determinant is .   Before: the unit square with e1 along the x-axis and e2 along the y-axis. After: the same square, but T(e1) is along the y-axis and T(e2) is along the x-axis.      This swaps rows 1 and 3 of , so the determinant is .     Row Replacement   Find the determinant of each elementary matrix. The answer might surprise you!     This does to . You might recognize it as a horizontal shear! stays the same, and slants over to .   Before: the unit square. After: a parallelogram with sides T(e1) = (1, 0) and T(e2) = (-2, 1). It still has a width of 1 and a height of 1.   We get a parallelogram, but its width is still and its height is still . So the area is , and the orientation is preserved. The determinant is .     This does to . It's a row replacement, so the determinant is just .      Summary of Main Ideas    Scaling a row by has determinant .  A row swap has determinant .  A row replacement has determinant , because it's a shear.       "
},
{
  "id": "video-subsec-determinant-elementary",
  "level": "2",
  "url": "subsec-determinant-elementary.html#video-subsec-determinant-elementary",
  "type": "Figure",
  "number": "6.2.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-det-elementary",
  "level": "2",
  "url": "subsec-determinant-elementary.html#thm-det-elementary",
  "type": "Theorem",
  "number": "6.2.2",
  "title": "Determinants of Elementary Matrices.",
  "body": " Determinants of Elementary Matrices  The determinant of the identity matrix is . The determinant of an elementary matrix depends on the type of row operation, as shown in the table.  "
},
{
  "id": "table-det-elementary",
  "level": "2",
  "url": "subsec-determinant-elementary.html#table-det-elementary",
  "type": "Table",
  "number": "6.2.3",
  "title": "The Determinant of Each Type of Elementary Matrix",
  "body": " The Determinant of Each Type of Elementary Matrix   Row operation Determinant Why?  Scale a row by One side gets scaled by .  Row swap The orientation is reversed.  Row replacement A shear keeps the same area.   "
},
{
  "id": "ex-det-e-scale",
  "level": "2",
  "url": "subsec-determinant-elementary.html#ex-det-e-scale",
  "type": "Example",
  "number": "6.2.4",
  "title": "Row Scaling.",
  "body": " Row Scaling   Find the determinant of each elementary matrix.     This scales the third row of by . We already did this one! The height of the unit cube gets scaled by , so the determinant is . In general, row scaling scales one of the 's, which scales the volume by the same amount.     This scales the third row of by , so the determinant is .   "
},
{
  "id": "ex-det-e-swap",
  "level": "2",
  "url": "subsec-determinant-elementary.html#ex-det-e-swap",
  "type": "Example",
  "number": "6.2.5",
  "title": "Row Swap.",
  "body": " Row Swap   Find the determinant of each elementary matrix.     This swaps the rows of . So goes where was, and goes where was. The area stays the same, but the orientation is reversed. The determinant is .   Before: the unit square with e1 along the x-axis and e2 along the y-axis. After: the same square, but T(e1) is along the y-axis and T(e2) is along the x-axis.      This swaps rows 1 and 3 of , so the determinant is .   "
},
{
  "id": "ex-det-e-replace",
  "level": "2",
  "url": "subsec-determinant-elementary.html#ex-det-e-replace",
  "type": "Example",
  "number": "6.2.6",
  "title": "Row Replacement.",
  "body": " Row Replacement   Find the determinant of each elementary matrix. The answer might surprise you!     This does to . You might recognize it as a horizontal shear! stays the same, and slants over to .   Before: the unit square. After: a parallelogram with sides T(e1) = (1, 0) and T(e2) = (-2, 1). It still has a width of 1 and a height of 1.   We get a parallelogram, but its width is still and its height is still . So the area is , and the orientation is preserved. The determinant is .     This does to . It's a row replacement, so the determinant is just .   "
},
{
  "id": "subsec-determinant-products",
  "level": "1",
  "url": "subsec-determinant-products.html",
  "type": "Subsection",
  "number": "6.2.2",
  "title": "The Determinant of Products",
  "body": " The Determinant of Products  What happens to the determinant when we multiply two matrices? It works out as nicely as you could hope!    Watch this first. The notes from the video are typed up below.      The Determinant of a Product  If and are both matrices, then    Why should this be true? Remember that corresponds to doing first, and then . Let's follow the unit square. First, turns it into a parallelogram with area . Then scales that area by . So the final area is !   Three graphs in a row. The unit square has area 1. After T_B, it is a parallelogram with area equal to the absolute value of det(B). After T_A, it is a parallelogram with area equal to the absolute value of det(A) times the absolute value of det(B).   We left orientation out of this discussion. But if you account for it, the signs work out too.   Splitting Up a Determinant   Compute each determinant.     Split it up into the product of two determinants. We don't even have to multiply the matrices!  The first matrix is an elementary matrix for a row swap (rows 1 and 4), so its determinant is .  The second matrix is an elementary matrix for the row replacement , so its determinant is .  So the answer is .     We can write this as a product of three elementary matrices, one for each row scaling: The determinants are , , and . So the answer is .      Summary of Main Ideas     The areas multiply, because one transformation happens after the other.  For a diagonal matrix, the determinant is the product of the entries along the diagonal.       "
},
{
  "id": "video-subsec-determinant-products",
  "level": "2",
  "url": "subsec-determinant-products.html#video-subsec-determinant-products",
  "type": "Figure",
  "number": "6.2.7",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-det-product",
  "level": "2",
  "url": "subsec-determinant-products.html#thm-det-product",
  "type": "Theorem",
  "number": "6.2.8",
  "title": "The Determinant of a Product.",
  "body": " The Determinant of a Product  If and are both matrices, then   "
},
{
  "id": "ex-det-product",
  "level": "2",
  "url": "subsec-determinant-products.html#ex-det-product",
  "type": "Example",
  "number": "6.2.9",
  "title": "Splitting Up a Determinant.",
  "body": " Splitting Up a Determinant   Compute each determinant.     Split it up into the product of two determinants. We don't even have to multiply the matrices!  The first matrix is an elementary matrix for a row swap (rows 1 and 4), so its determinant is .  The second matrix is an elementary matrix for the row replacement , so its determinant is .  So the answer is .     We can write this as a product of three elementary matrices, one for each row scaling: The determinants are , , and . So the answer is .   "
},
{
  "id": "subsec-determinant-row-ops",
  "level": "1",
  "url": "subsec-determinant-row-ops.html",
  "type": "Subsection",
  "number": "6.2.3",
  "title": "Effect of Row Operations on the Determinant",
  "body": " Effect of Row Operations on the Determinant  We know that a row operation is the same as multiplying by an elementary matrix. So now we can figure out exactly how each row operation changes the determinant!    Watch this first. The notes from the video are typed up below.      Video corrections:  At 0:32, should be , not . At 5:40, the second row of the matrix should be .    Row Operations and the Determinant  Suppose is an matrix. If you scale a single row of by , the determinant is scaled by . If you swap two rows of , the determinant changes sign. If you do a row replacement , the determinant does not change.    Why Does This Work?   Use elementary matrices to explain the first one. Then try the other two!    If scales a row by , then is with that row scaled. And The other two work the same way. For a row swap, , so . For a row replacement, , so .     Scaling an Entire Matrix  If is an matrix, then .   Be careful with this one! There are rows, and each row gets scaled by . That's why we get copies of .   Examples with Row Scaling   Suppose . Compute each determinant.     Factor the out of the first row: .     Factor a out of the first row and out of the second row. That gives us .     Now there is a factor of for each row: . This is the same as !     Scaling a 4x4 Matrix   Try these on your own first!    Suppose is a matrix where . Find .  There are rows, so .    Suppose are matrices where , , and . Find .  Think of it as scaling the matrix , and then split up the product:      What Row Operation Was It?   Suppose . Figure out which row operations were performed, and then compute each determinant.     The row operation is . Row replacement does not change the determinant, so it is still .     The row operation is . A row swap changes the sign, so the determinant is .     This is more than one swap. First do to get the last matrix, and then do . The first swap gives us , and the second swap changes the sign again, so the determinant is . With two row swaps, the negatives cancel out!      Summary of Main Ideas    Scaling one row by scales the determinant by .  A row swap changes the sign of the determinant.  A row replacement does not change the determinant.  . Don't forget the !       "
},
{
  "id": "video-subsec-determinant-row-ops",
  "level": "2",
  "url": "subsec-determinant-row-ops.html#video-subsec-determinant-row-ops",
  "type": "Figure",
  "number": "6.2.10",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-det-row-ops",
  "level": "2",
  "url": "subsec-determinant-row-ops.html#thm-det-row-ops",
  "type": "Theorem",
  "number": "6.2.11",
  "title": "Row Operations and the Determinant.",
  "body": " Row Operations and the Determinant  Suppose is an matrix. If you scale a single row of by , the determinant is scaled by . If you swap two rows of , the determinant changes sign. If you do a row replacement , the determinant does not change.  "
},
{
  "id": "ex-why-det-row-ops",
  "level": "2",
  "url": "subsec-determinant-row-ops.html#ex-why-det-row-ops",
  "type": "Example",
  "number": "6.2.12",
  "title": "Why Does This Work?",
  "body": " Why Does This Work?   Use elementary matrices to explain the first one. Then try the other two!    If scales a row by , then is with that row scaled. And The other two work the same way. For a row swap, , so . For a row replacement, , so .   "
},
{
  "id": "fact-det-scale-matrix",
  "level": "2",
  "url": "subsec-determinant-row-ops.html#fact-det-scale-matrix",
  "type": "Fact",
  "number": "6.2.13",
  "title": "Scaling an Entire Matrix.",
  "body": " Scaling an Entire Matrix  If is an matrix, then .  "
},
{
  "id": "ex-det-scaling",
  "level": "2",
  "url": "subsec-determinant-row-ops.html#ex-det-scaling",
  "type": "Example",
  "number": "6.2.14",
  "title": "Examples with Row Scaling.",
  "body": " Examples with Row Scaling   Suppose . Compute each determinant.     Factor the out of the first row: .     Factor a out of the first row and out of the second row. That gives us .     Now there is a factor of for each row: . This is the same as !   "
},
{
  "id": "ex-det-scaling-4x4",
  "level": "2",
  "url": "subsec-determinant-row-ops.html#ex-det-scaling-4x4",
  "type": "Example",
  "number": "6.2.15",
  "title": "Scaling a 4x4 Matrix.",
  "body": " Scaling a 4x4 Matrix   Try these on your own first!    Suppose is a matrix where . Find .  There are rows, so .    Suppose are matrices where , , and . Find .  Think of it as scaling the matrix , and then split up the product:    "
},
{
  "id": "ex-det-other-row-ops",
  "level": "2",
  "url": "subsec-determinant-row-ops.html#ex-det-other-row-ops",
  "type": "Example",
  "number": "6.2.16",
  "title": "What Row Operation Was It?",
  "body": " What Row Operation Was It?   Suppose . Figure out which row operations were performed, and then compute each determinant.     The row operation is . Row replacement does not change the determinant, so it is still .     The row operation is . A row swap changes the sign, so the determinant is .     This is more than one swap. First do to get the last matrix, and then do . The first swap gives us , and the second swap changes the sign again, so the determinant is . With two row swaps, the negatives cancel out!   "
},
{
  "id": "practice-6-2",
  "level": "1",
  "url": "practice-6-2.html",
  "type": "Exercises",
  "number": "6.2.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Following the Row Operations   Suppose and . Compute each determinant.     The row operation is . This is a row replacement, so the determinant is still .     Start with the matrix from part (a), and see what changed. There are two things:  Row 3 was scaled by , which multiplies the determinant by .  Rows 2 and 3 were swapped, which changes the sign.  So the determinant is .     All rows get scaled by , so .        "
},
{
  "id": "prac-6-2-row-ops",
  "level": "2",
  "url": "practice-6-2.html#prac-6-2-row-ops",
  "type": "Exercise",
  "number": "6.2.4.1",
  "title": "Following the Row Operations.",
  "body": " Following the Row Operations   Suppose and . Compute each determinant.     The row operation is . This is a row replacement, so the determinant is still .     Start with the matrix from part (a), and see what changed. There are two things:  Row 3 was scaled by , which multiplies the determinant by .  Rows 2 and 3 were swapped, which changes the sign.  So the determinant is .     All rows get scaled by , so .   "
},
{
  "id": "homework-6-2",
  "level": "1",
  "url": "homework-6-2.html",
  "type": "Exercises",
  "number": "6.2.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Determinants of Elementary Matrices   Each matrix below is an elementary matrix. State which row operation the elementary matrix corresponds to, and then state the determinant of the elementary matrix.     , and the determinant is     , and the determinant is     , and the determinant is     Following the Row Operations   Suppose and . Compute the following determinants.                    "
},
{
  "id": "hw-6-2-elementary",
  "level": "2",
  "url": "homework-6-2.html#hw-6-2-elementary",
  "type": "Exercise",
  "number": "6.2.5.1",
  "title": "Determinants of Elementary Matrices.",
  "body": " Determinants of Elementary Matrices   Each matrix below is an elementary matrix. State which row operation the elementary matrix corresponds to, and then state the determinant of the elementary matrix.     , and the determinant is     , and the determinant is     , and the determinant is   "
},
{
  "id": "hw-6-2-row-ops",
  "level": "2",
  "url": "homework-6-2.html#hw-6-2-row-ops",
  "type": "Exercise",
  "number": "6.2.5.2",
  "title": "Following the Row Operations.",
  "body": " Following the Row Operations   Suppose and . Compute the following determinants.               "
},
{
  "id": "subsec-determinant-row-reduction",
  "level": "1",
  "url": "subsec-determinant-row-reduction.html",
  "type": "Subsection",
  "number": "6.3.1",
  "title": "Computing the Determinant Using Row Reduction",
  "body": " Computing the Determinant Using Row Reduction  Now we have the tools to compute the determinant of any  matrix! We use row operations, and we keep track of how each one changes the determinant.    Watch this first. The notes from the video are typed up below.      Video correction: At 5:21, the first row should be . That makes the third row at 5:28. The final answer, , is still correct!  Here's what we know so far. If is singular, then . If is invertible, then we can reduce it to , and we know that . So we just have to keep track of what happens along the way! (We will improve this method in a minute.)   Reducing All the Way to the Identity   Compute .    Step 1: Row replacements  Use row replacements to get zeros above the pivots.  Use and . Then use . Row replacement doesn't change the determinant, so     Step 2: Row scaling  Factor a number out of each row to get to the identity matrix.  When you scale a row, the constant factors out in front:     Look at the original matrix. It was already in echelon form, and the answer is just , the product of the numbers on the diagonal! The other numbers didn't matter, because we got rid of them with row replacements.   The Determinant of a Matrix in Echelon Form  If a square matrix is in echelon form, then is the product of the entries along the diagonal .   Technically, we've only made this argument for invertible matrices, because we reduced all the way to . So let's check one that isn't invertible.   Does It Work for Singular Matrices Too?   Compute by multiplying along the diagonal. Does this match what you already know?     It works! The first two columns are multiples of each other, so we already knew that the matrix is singular and the determinant is .     Computing a Determinant with Row Reduction  Use row operations to get the matrix into echelon form. You do not have to go all the way to reduced echelon form! Keep track of how each row operation changes the determinant: Scaling: the constant factors out in front. Swap: put a negative sign in front. Replacement: nothing changes. Multiply along the diagonal, and don't forget the numbers in front!    Using the Improved Method   Compute .    Step 1: Scale  Factor a out of the first row.     Step 2: Replace  Use .  Row replacement does not change the determinant.    Step 3: Swap  Use .  The swap changes the sign!    Step 4: Finish  Now it's in echelon form. Multiply along the diagonal.       Summary of Main Ideas    If a square matrix is in echelon form, multiply along the diagonal.  To find any determinant, get the matrix into echelon form, and keep track of your row operations.  Row replacements are free! Swaps give you a negative sign, and scaling gives you a number in front.       "
},
{
  "id": "video-subsec-determinant-row-reduction",
  "level": "2",
  "url": "subsec-determinant-row-reduction.html#video-subsec-determinant-row-reduction",
  "type": "Figure",
  "number": "6.3.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-det-to-identity",
  "level": "2",
  "url": "subsec-determinant-row-reduction.html#ex-det-to-identity",
  "type": "Example",
  "number": "6.3.2",
  "title": "Reducing All the Way to the Identity.",
  "body": " Reducing All the Way to the Identity   Compute .    Step 1: Row replacements  Use row replacements to get zeros above the pivots.  Use and . Then use . Row replacement doesn't change the determinant, so     Step 2: Row scaling  Factor a number out of each row to get to the identity matrix.  When you scale a row, the constant factors out in front:    "
},
{
  "id": "thm-det-echelon",
  "level": "2",
  "url": "subsec-determinant-row-reduction.html#thm-det-echelon",
  "type": "Theorem",
  "number": "6.3.3",
  "title": "The Determinant of a Matrix in Echelon Form.",
  "body": " The Determinant of a Matrix in Echelon Form  If a square matrix is in echelon form, then is the product of the entries along the diagonal .  "
},
{
  "id": "ex-det-echelon-zero",
  "level": "2",
  "url": "subsec-determinant-row-reduction.html#ex-det-echelon-zero",
  "type": "Example",
  "number": "6.3.4",
  "title": "Does It Work for Singular Matrices Too?",
  "body": " Does It Work for Singular Matrices Too?   Compute by multiplying along the diagonal. Does this match what you already know?     It works! The first two columns are multiples of each other, so we already knew that the matrix is singular and the determinant is .   "
},
{
  "id": "alg-det-row-reduction",
  "level": "2",
  "url": "subsec-determinant-row-reduction.html#alg-det-row-reduction",
  "type": "Algorithm",
  "number": "6.3.5",
  "title": "Computing a Determinant with Row Reduction.",
  "body": " Computing a Determinant with Row Reduction  Use row operations to get the matrix into echelon form. You do not have to go all the way to reduced echelon form! Keep track of how each row operation changes the determinant: Scaling: the constant factors out in front. Swap: put a negative sign in front. Replacement: nothing changes. Multiply along the diagonal, and don't forget the numbers in front!  "
},
{
  "id": "ex-det-row-reduction",
  "level": "2",
  "url": "subsec-determinant-row-reduction.html#ex-det-row-reduction",
  "type": "Example",
  "number": "6.3.6",
  "title": "Using the Improved Method.",
  "body": " Using the Improved Method   Compute .    Step 1: Scale  Factor a out of the first row.     Step 2: Replace  Use .  Row replacement does not change the determinant.    Step 3: Swap  Use .  The swap changes the sign!    Step 4: Finish  Now it's in echelon form. Multiply along the diagonal.    "
},
{
  "id": "subsec-cofactor",
  "level": "1",
  "url": "subsec-cofactor.html",
  "type": "Subsection",
  "number": "6.3.2",
  "title": "Computing the Determinant Using Cofactor Expansion",
  "body": " Computing the Determinant Using Cofactor Expansion  There's another way to compute a determinant, which gives us a more concrete formula. It's especially nice when the matrix has a lot of zeros!    Watch this first. The notes from the video are typed up below.      Video correction: At 4:07, the cofactor should be .   The Determinant of a 3x3 Matrix      This looks really hard to memorize! But there's an easy way to remember it. For each entry in the first row, cross out the row and column that it's in . What's left over is the smaller matrix that goes with it. The signs go plus, minus, plus.   Crossing Out Rows and Columns   Compute .    Step 1: Cross out  For each entry in the first row, cross out its row and column. What is left over?  Here is what's left for each of the three terms:   Three copies of the matrix. For the first term, row 1 and column 1 are crossed out, which leaves 4, -1, -2, 0. For the second term, row 1 and column 2 are crossed out, which leaves 2, -1, 0, 0. For the third term, row 1 and column 3 are crossed out, which leaves 2, 4, 0, -2.     Step 2: Compute  Write out the three terms, and compute.   We never had to compute the last one, because it gets multiplied by ! Also, the determinant is not , so this matrix is invertible.    To do this for bigger matrices, we need a name for these pieces.   Cofactor  Let be an matrix, and let be the smaller matrix you get by deleting row and column of . The  cofactor of is    The just gives you the sign. It's when is even, and it's when is odd.   Finding Cofactors   Let . Find each cofactor.     Delete row 1 and column 1:     Delete row 2 and column 3:     Delete row 3 and column 1:     Cofactor Expansion  Suppose is an matrix. You can compute by expanding along any row or column: Along row : Along column :   No matter which row or column you pick, you get the same answer. So pick the one with the most zeros!   Picking a Good Row   Compute .    Step 1: Pick a row  Which row or column should we expand along?  The third row, because it's mostly zeros! The only term that doesn't disappear is the one with the . It's in row 3 and column 1:     Step 2: Expand again  Now we have a smaller determinant. Do it again!  The first row of this matrix has lots of zeros, so expand along that one. The is in row 1 and column 3:      Expanding Along a Column   Compute .    Use cofactor expansion along the first column.  Everything disappears except for the , and then the :     Is there an easier way?  Yes! The matrix is already in echelon form, so we can just multiply along the diagonal: .      Summary of Main Ideas    For each entry in a row (or column), cross out its row and column, and take the determinant of what's left.  The sign is .  You can expand along any row or column. Pick one with lots of zeros!       "
},
{
  "id": "video-subsec-cofactor",
  "level": "2",
  "url": "subsec-cofactor.html#video-subsec-cofactor",
  "type": "Figure",
  "number": "6.3.7",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-det-3x3",
  "level": "2",
  "url": "subsec-cofactor.html#thm-det-3x3",
  "type": "Theorem",
  "number": "6.3.8",
  "title": "The Determinant of a 3x3 Matrix.",
  "body": " The Determinant of a 3x3 Matrix     "
},
{
  "id": "ex-cofactor-3x3",
  "level": "2",
  "url": "subsec-cofactor.html#ex-cofactor-3x3",
  "type": "Example",
  "number": "6.3.9",
  "title": "Crossing Out Rows and Columns.",
  "body": " Crossing Out Rows and Columns   Compute .    Step 1: Cross out  For each entry in the first row, cross out its row and column. What is left over?  Here is what's left for each of the three terms:   Three copies of the matrix. For the first term, row 1 and column 1 are crossed out, which leaves 4, -1, -2, 0. For the second term, row 1 and column 2 are crossed out, which leaves 2, -1, 0, 0. For the third term, row 1 and column 3 are crossed out, which leaves 2, 4, 0, -2.     Step 2: Compute  Write out the three terms, and compute.   We never had to compute the last one, because it gets multiplied by ! Also, the determinant is not , so this matrix is invertible.   "
},
{
  "id": "def-cofactor",
  "level": "2",
  "url": "subsec-cofactor.html#def-cofactor",
  "type": "Definition",
  "number": "6.3.10",
  "title": "Cofactor.",
  "body": " Cofactor  Let be an matrix, and let be the smaller matrix you get by deleting row and column of . The  cofactor of is   "
},
{
  "id": "ex-cofactors",
  "level": "2",
  "url": "subsec-cofactor.html#ex-cofactors",
  "type": "Example",
  "number": "6.3.11",
  "title": "Finding Cofactors.",
  "body": " Finding Cofactors   Let . Find each cofactor.     Delete row 1 and column 1:     Delete row 2 and column 3:     Delete row 3 and column 1:   "
},
{
  "id": "thm-cofactor-expansion",
  "level": "2",
  "url": "subsec-cofactor.html#thm-cofactor-expansion",
  "type": "Theorem",
  "number": "6.3.12",
  "title": "Cofactor Expansion.",
  "body": " Cofactor Expansion  Suppose is an matrix. You can compute by expanding along any row or column: Along row : Along column :  "
},
{
  "id": "ex-cofactor-4x4",
  "level": "2",
  "url": "subsec-cofactor.html#ex-cofactor-4x4",
  "type": "Example",
  "number": "6.3.13",
  "title": "Picking a Good Row.",
  "body": " Picking a Good Row   Compute .    Step 1: Pick a row  Which row or column should we expand along?  The third row, because it's mostly zeros! The only term that doesn't disappear is the one with the . It's in row 3 and column 1:     Step 2: Expand again  Now we have a smaller determinant. Do it again!  The first row of this matrix has lots of zeros, so expand along that one. The is in row 1 and column 3:    "
},
{
  "id": "ex-cofactor-column",
  "level": "2",
  "url": "subsec-cofactor.html#ex-cofactor-column",
  "type": "Example",
  "number": "6.3.14",
  "title": "Expanding Along a Column.",
  "body": " Expanding Along a Column   Compute .    Use cofactor expansion along the first column.  Everything disappears except for the , and then the :     Is there an easier way?  Yes! The matrix is already in echelon form, so we can just multiply along the diagonal: .   "
},
{
  "id": "subsec-determinant-properties",
  "level": "1",
  "url": "subsec-determinant-properties.html",
  "type": "Subsection",
  "number": "6.3.3",
  "title": "Other Properties of Determinants",
  "body": " Other Properties of Determinants  We finish with a few more properties. They let us find lots of determinants without ever seeing the actual matrices!    Watch this first. The notes from the video are typed up below.      Properties of Determinants  Suppose and are matrices. , if is invertible    Where Do These Come From?   We already know the first one and the last one. Use the first one to explain the second and third! (We'll skip the justification for the transpose, and just take it for a fact.)    Why is ?  Write it out, and split up the product:    Why is ?  We know that , so Divide both sides by . We're allowed to do that, because is invertible, so !     Using the Properties   Let and be matrices with and . Compute each of the following.             , because .      The 's cancel out, and we just get !     A Non-Property!  In general, . Determinants split up over products, but not over sums!   Why does it work for products, but not for sums? The product means that we do one transformation after another, so the areas multiply. There is no reason like that for .   Finding a Counterexample   If you feel like it, try to come up with an example that shows this is not true!    Here's an easy one. Let and . Then . But , so .      Summary of Main Ideas    , , and   Determinants do not split up over sums.       "
},
{
  "id": "video-subsec-determinant-properties",
  "level": "2",
  "url": "subsec-determinant-properties.html#video-subsec-determinant-properties",
  "type": "Figure",
  "number": "6.3.15",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-det-properties",
  "level": "2",
  "url": "subsec-determinant-properties.html#thm-det-properties",
  "type": "Theorem",
  "number": "6.3.16",
  "title": "Properties of Determinants.",
  "body": " Properties of Determinants  Suppose and are matrices. , if is invertible  "
},
{
  "id": "ex-why-det-properties",
  "level": "2",
  "url": "subsec-determinant-properties.html#ex-why-det-properties",
  "type": "Example",
  "number": "6.3.17",
  "title": "Where Do These Come From?",
  "body": " Where Do These Come From?   We already know the first one and the last one. Use the first one to explain the second and third! (We'll skip the justification for the transpose, and just take it for a fact.)    Why is ?  Write it out, and split up the product:    Why is ?  We know that , so Divide both sides by . We're allowed to do that, because is invertible, so !   "
},
{
  "id": "ex-det-properties",
  "level": "2",
  "url": "subsec-determinant-properties.html#ex-det-properties",
  "type": "Example",
  "number": "6.3.18",
  "title": "Using the Properties.",
  "body": " Using the Properties   Let and be matrices with and . Compute each of the following.             , because .      The 's cancel out, and we just get !   "
},
{
  "id": "warn-det-sum",
  "level": "2",
  "url": "subsec-determinant-properties.html#warn-det-sum",
  "type": "Warning",
  "number": "6.3.19",
  "title": "A Non-Property!",
  "body": " A Non-Property!  In general, . Determinants split up over products, but not over sums!  "
},
{
  "id": "ex-det-sum",
  "level": "2",
  "url": "subsec-determinant-properties.html#ex-det-sum",
  "type": "Example",
  "number": "6.3.20",
  "title": "Finding a Counterexample.",
  "body": " Finding a Counterexample   If you feel like it, try to come up with an example that shows this is not true!    Here's an easy one. Let and . Then . But , so .   "
},
{
  "id": "practice-6-3",
  "level": "1",
  "url": "practice-6-3.html",
  "type": "Exercises",
  "number": "6.3.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Using Row Reduction   Find using row reduction to echelon form.    Do the row operations, and keep track of what happens to the determinant.  Factor a out of the first row: Use , which doesn't change the determinant: Use , which changes the sign:     Finish the computation.  It's in echelon form, so multiply along the diagonal: .     Using All of the Properties   Suppose and are matrices where and . Compute .    The scales all rows, so it comes out as :      Watch the Parentheses!   Suppose is a matrix where . These look almost the same, but they have different answers!     Here we are scaling the matrix :     Here we are taking the inverse of the matrix :        "
},
{
  "id": "prac-6-3-row-reduction",
  "level": "2",
  "url": "practice-6-3.html#prac-6-3-row-reduction",
  "type": "Exercise",
  "number": "6.3.4.1",
  "title": "Using Row Reduction.",
  "body": " Using Row Reduction   Find using row reduction to echelon form.    Do the row operations, and keep track of what happens to the determinant.  Factor a out of the first row: Use , which doesn't change the determinant: Use , which changes the sign:     Finish the computation.  It's in echelon form, so multiply along the diagonal: .   "
},
{
  "id": "prac-6-3-properties",
  "level": "2",
  "url": "practice-6-3.html#prac-6-3-properties",
  "type": "Exercise",
  "number": "6.3.4.2",
  "title": "Using All of the Properties.",
  "body": " Using All of the Properties   Suppose and are matrices where and . Compute .    The scales all rows, so it comes out as :    "
},
{
  "id": "prac-6-3-parentheses",
  "level": "2",
  "url": "practice-6-3.html#prac-6-3-parentheses",
  "type": "Exercise",
  "number": "6.3.4.3",
  "title": "Watch the Parentheses!",
  "body": " Watch the Parentheses!   Suppose is a matrix where . These look almost the same, but they have different answers!     Here we are scaling the matrix :     Here we are taking the inverse of the matrix :   "
},
{
  "id": "homework-6-3",
  "level": "1",
  "url": "homework-6-3.html",
  "type": "Exercises",
  "number": "6.3.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Using Row Reduction   Find each determinant using row reduction to echelon form.             Using Cofactor Expansion   Find each determinant using cofactor expansion. Pick your row or column carefully!             Is It Invertible?   Use a determinant to decide if each matrix is invertible.     The determinant is , so it is not invertible.     The determinant is , so it is invertible.     Showing That Vectors are Dependent   Use a determinant to show that the set of vectors is linearly dependent. In addition to your determinant calculation, your justification must include at least one complete sentence explaining why the set is linearly dependent.   Put the vectors in the columns of a matrix. The determinant is , so the columns are linearly dependent.    Using the Properties   Let and be matrices with and . Find each determinant.                                    "
},
{
  "id": "hw-6-3-row-reduction",
  "level": "2",
  "url": "homework-6-3.html#hw-6-3-row-reduction",
  "type": "Exercise",
  "number": "6.3.5.1",
  "title": "Using Row Reduction.",
  "body": " Using Row Reduction   Find each determinant using row reduction to echelon form.           "
},
{
  "id": "hw-6-3-cofactor",
  "level": "2",
  "url": "homework-6-3.html#hw-6-3-cofactor",
  "type": "Exercise",
  "number": "6.3.5.2",
  "title": "Using Cofactor Expansion.",
  "body": " Using Cofactor Expansion   Find each determinant using cofactor expansion. Pick your row or column carefully!           "
},
{
  "id": "hw-6-3-invertible",
  "level": "2",
  "url": "homework-6-3.html#hw-6-3-invertible",
  "type": "Exercise",
  "number": "6.3.5.3",
  "title": "Is It Invertible?",
  "body": " Is It Invertible?   Use a determinant to decide if each matrix is invertible.     The determinant is , so it is not invertible.     The determinant is , so it is invertible.   "
},
{
  "id": "hw-6-3-dependent",
  "level": "2",
  "url": "homework-6-3.html#hw-6-3-dependent",
  "type": "Exercise",
  "number": "6.3.5.4",
  "title": "Showing That Vectors are Dependent.",
  "body": " Showing That Vectors are Dependent   Use a determinant to show that the set of vectors is linearly dependent. In addition to your determinant calculation, your justification must include at least one complete sentence explaining why the set is linearly dependent.   Put the vectors in the columns of a matrix. The determinant is , so the columns are linearly dependent.  "
},
{
  "id": "hw-6-3-properties",
  "level": "2",
  "url": "homework-6-3.html#hw-6-3-properties",
  "type": "Exercise",
  "number": "6.3.5.5",
  "title": "Using the Properties.",
  "body": " Using the Properties   Let and be matrices with and . Find each determinant.                               "
},
{
  "id": "subsec-eigenvectors",
  "level": "1",
  "url": "subsec-eigenvectors.html",
  "type": "Subsection",
  "number": "7.1.1",
  "title": "The Meaning of Eigenvectors and Eigenvalues",
  "body": " The Meaning of Eigenvectors and Eigenvalues  We're going to spend quite a bit of time on eigenvalues and eigenvectors, because they have a lot of really important applications! Here we learn what they mean, and what they look like in a linear transformation.    Watch this first. The notes from the video are typed up below.      Eigenvalues and Eigenvectors  A scalar is called an eigenvalue of an matrix if there is a nonzero solution of Such a vector is called an eigenvector corresponding to .  We can also say this in terms of a linear transformation . Then is an eigenvalue and is an eigenvector if .   This might not seem very interesting yet, but we're definitely going to explore it more! First, let's see how to check if something is an eigenvector.   Is It an Eigenvector?   Let . To check a vector, multiply it by , and see if you get a multiple of the vector you started with.    Show that is an eigenvector.   So . That means is an eigenvector, and its eigenvalue is .    Show that is not an eigenvector.   Is this a multiple of ? To get the top number, we would have to multiply by . To get the bottom number, we would have to multiply by . But you have to scale both components by the same amount! There is no possible , so is not an eigenvector.    What does an eigenvector look like in a linear transformation? If is an eigenvector, then goes in the same direction as , but it's scaled by . (If is negative, it goes in the opposite direction.) Either way, stays along the same line as .   Two graphs. Before: a vector v. After: T(v) equals lambda times v, which is longer and lies along the same line as v.    Try it! Move the vector around, and watch what happens to . When they line up, you found an eigenvector! Can you find eigenvectors with two different eigenvalues?    Finding Eigenvectors by Looking at a Picture   Let be the transformation that projects vectors onto the -axis, and then scales them horizontally by a factor of . We can find the eigenvectors just by looking at what happens to four types of vectors! Decide if each one is an eigenvector.    , a nonzero vector that is not along an axis  We project down onto the -axis, and then stretch it. So and don't go in the same direction. It is not an eigenvector.   Before: the vector w is slanted, the vector v is along the x-axis, and the vector p is along the y-axis. After: T(w) and T(v) both lie along the x-axis, T(v) is three times as long as v, and T(p) is the zero vector.     , a nonzero vector along the -axis  Projecting doesn't change , because it's already on the -axis. Then it becomes three times as long. So , which means that  is an eigenvector with .    , a nonzero vector along the -axis  This one is kind of funny! Projecting onto the -axis gives us the zero vector, and it stays the zero vector when we scale it. So . That means  is an eigenvector, with . When an eigenvalue is , the eigenvector gets sent to the zero vector.    , the zero vector  We know that , which is true for any linear transformation. It kind of feels like this should count, because it stays the same! But what would the eigenvalue be? You could pick any you want. For example, . That's why we don't allow it. By definition, is never an eigenvector.    Check your answers with the standard matrix of .  The standard matrix is . For any and , and It matches!     Don't Mix These Up!  The vector   cannot be an eigenvector. But the number   can be an eigenvalue!    Zero as an Eigenvalue  Having as an eigenvalue is equivalent to being singular .    Why is That True?   What does it mean for to be an eigenvalue? Connect it to the null space.    If is an eigenvalue, then there is a nonzero where . That's the same as saying that the null space contains nonzero vectors, which is equivalent to being singular.      Summary of Main Ideas    is an eigenvector of if and .  stays along the same line as , and it is scaled by .  The zero vector is never an eigenvector. But can be an eigenvalue, and that means is singular.       "
},
{
  "id": "video-subsec-eigenvectors",
  "level": "2",
  "url": "subsec-eigenvectors.html#video-subsec-eigenvectors",
  "type": "Figure",
  "number": "7.1.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-eigenvector",
  "level": "2",
  "url": "subsec-eigenvectors.html#def-eigenvector",
  "type": "Definition",
  "number": "7.1.2",
  "title": "Eigenvalues and Eigenvectors.",
  "body": " Eigenvalues and Eigenvectors  A scalar is called an eigenvalue of an matrix if there is a nonzero solution of Such a vector is called an eigenvector corresponding to .  We can also say this in terms of a linear transformation . Then is an eigenvalue and is an eigenvector if .  "
},
{
  "id": "ex-check-eigenvector",
  "level": "2",
  "url": "subsec-eigenvectors.html#ex-check-eigenvector",
  "type": "Example",
  "number": "7.1.3",
  "title": "Is It an Eigenvector?",
  "body": " Is It an Eigenvector?   Let . To check a vector, multiply it by , and see if you get a multiple of the vector you started with.    Show that is an eigenvector.   So . That means is an eigenvector, and its eigenvalue is .    Show that is not an eigenvector.   Is this a multiple of ? To get the top number, we would have to multiply by . To get the bottom number, we would have to multiply by . But you have to scale both components by the same amount! There is no possible , so is not an eigenvector.   "
},
{
  "id": "ex-eigen-visual",
  "level": "2",
  "url": "subsec-eigenvectors.html#ex-eigen-visual",
  "type": "Example",
  "number": "7.1.4",
  "title": "Finding Eigenvectors by Looking at a Picture.",
  "body": " Finding Eigenvectors by Looking at a Picture   Let be the transformation that projects vectors onto the -axis, and then scales them horizontally by a factor of . We can find the eigenvectors just by looking at what happens to four types of vectors! Decide if each one is an eigenvector.    , a nonzero vector that is not along an axis  We project down onto the -axis, and then stretch it. So and don't go in the same direction. It is not an eigenvector.   Before: the vector w is slanted, the vector v is along the x-axis, and the vector p is along the y-axis. After: T(w) and T(v) both lie along the x-axis, T(v) is three times as long as v, and T(p) is the zero vector.     , a nonzero vector along the -axis  Projecting doesn't change , because it's already on the -axis. Then it becomes three times as long. So , which means that  is an eigenvector with .    , a nonzero vector along the -axis  This one is kind of funny! Projecting onto the -axis gives us the zero vector, and it stays the zero vector when we scale it. So . That means  is an eigenvector, with . When an eigenvalue is , the eigenvector gets sent to the zero vector.    , the zero vector  We know that , which is true for any linear transformation. It kind of feels like this should count, because it stays the same! But what would the eigenvalue be? You could pick any you want. For example, . That's why we don't allow it. By definition, is never an eigenvector.    Check your answers with the standard matrix of .  The standard matrix is . For any and , and It matches!   "
},
{
  "id": "warn-zero-eigen",
  "level": "2",
  "url": "subsec-eigenvectors.html#warn-zero-eigen",
  "type": "Warning",
  "number": "7.1.5",
  "title": "Don’t Mix These Up!",
  "body": " Don't Mix These Up!  The vector   cannot be an eigenvector. But the number   can be an eigenvalue!  "
},
{
  "id": "fact-zero-eigenvalue",
  "level": "2",
  "url": "subsec-eigenvectors.html#fact-zero-eigenvalue",
  "type": "Fact",
  "number": "7.1.6",
  "title": "Zero as an Eigenvalue.",
  "body": " Zero as an Eigenvalue  Having as an eigenvalue is equivalent to being singular .  "
},
{
  "id": "ex-why-zero-singular",
  "level": "2",
  "url": "subsec-eigenvectors.html#ex-why-zero-singular",
  "type": "Example",
  "number": "7.1.7",
  "title": "Why is That True?",
  "body": " Why is That True?   What does it mean for to be an eigenvalue? Connect it to the null space.    If is an eigenvalue, then there is a nonzero where . That's the same as saying that the null space contains nonzero vectors, which is equivalent to being singular.   "
},
{
  "id": "subsec-characteristic-equation",
  "level": "1",
  "url": "subsec-characteristic-equation.html",
  "type": "Subsection",
  "number": "7.1.2",
  "title": "Computing the Eigenvalues of a Matrix",
  "body": " Computing the Eigenvalues of a Matrix  Now we learn how to always find eigenvalues, using something called the characteristic equation. No more guessing and checking!    Watch this first. The notes from the video are typed up below.      The Characteristic Equation  A scalar is an eigenvalue of an matrix if and only if it satisfies the characteristic equation  The left side, , is called the characteristic polynomial of .    Why Does This Work?   Start with , where is nonzero. How do we end up with a determinant?    Subtract from both sides. Then write as , which lets us factor out . (We can't subtract a number from a matrix, so we need the !)   So the matrix times some nonzero vector equals . That means its nullity is greater than , so is singular. And being singular is equivalent to the determinant being !     Finding Eigenvalues   Find the eigenvalues of .    Step 1  Write out the matrix .   Everything that's not on the diagonal stays the same, because we're just subtracting . So in the future, you can skip right to this matrix. Just subtract along the diagonal of !     Step 2  Take the determinant to get the characteristic polynomial.       Step 3  Set it equal to , and solve for .   So the eigenvalues are and .     A Little More Practice   Find the eigenvalues of each matrix. Try them on your own first!      This is only when . So this matrix only has one eigenvalue!      If you try to factor this one, you might get a little stuck. So we use the quadratic formula: We're taking the square root of a negative number, so we get complex numbers. This matrix has two complex eigenvalues, one with the plus and one with the minus. It has no real eigenvalues.    If you want to see another way to think about this, 3Blue1Brown has a video with a quick trick for computing eigenvalues of a matrix. It's optional!    Summary of Main Ideas    To find , subtract along the diagonal of .  The eigenvalues are the solutions to .  The eigenvalues can be complex numbers.       "
},
{
  "id": "video-subsec-characteristic-equation",
  "level": "2",
  "url": "subsec-characteristic-equation.html#video-subsec-characteristic-equation",
  "type": "Figure",
  "number": "7.1.8",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-characteristic-equation",
  "level": "2",
  "url": "subsec-characteristic-equation.html#thm-characteristic-equation",
  "type": "Theorem",
  "number": "7.1.9",
  "title": "The Characteristic Equation.",
  "body": " The Characteristic Equation  A scalar is an eigenvalue of an matrix if and only if it satisfies the characteristic equation  The left side, , is called the characteristic polynomial of .  "
},
{
  "id": "ex-why-characteristic",
  "level": "2",
  "url": "subsec-characteristic-equation.html#ex-why-characteristic",
  "type": "Example",
  "number": "7.1.10",
  "title": "Why Does This Work?",
  "body": " Why Does This Work?   Start with , where is nonzero. How do we end up with a determinant?    Subtract from both sides. Then write as , which lets us factor out . (We can't subtract a number from a matrix, so we need the !)   So the matrix times some nonzero vector equals . That means its nullity is greater than , so is singular. And being singular is equivalent to the determinant being !   "
},
{
  "id": "ex-eigenvalues-2x2",
  "level": "2",
  "url": "subsec-characteristic-equation.html#ex-eigenvalues-2x2",
  "type": "Example",
  "number": "7.1.11",
  "title": "Finding Eigenvalues.",
  "body": " Finding Eigenvalues   Find the eigenvalues of .    Step 1  Write out the matrix .   Everything that's not on the diagonal stays the same, because we're just subtracting . So in the future, you can skip right to this matrix. Just subtract along the diagonal of !     Step 2  Take the determinant to get the characteristic polynomial.       Step 3  Set it equal to , and solve for .   So the eigenvalues are and .   "
},
{
  "id": "ex-eigenvalues-more",
  "level": "2",
  "url": "subsec-characteristic-equation.html#ex-eigenvalues-more",
  "type": "Example",
  "number": "7.1.12",
  "title": "A Little More Practice.",
  "body": " A Little More Practice   Find the eigenvalues of each matrix. Try them on your own first!      This is only when . So this matrix only has one eigenvalue!      If you try to factor this one, you might get a little stuck. So we use the quadratic formula: We're taking the square root of a negative number, so we get complex numbers. This matrix has two complex eigenvalues, one with the plus and one with the minus. It has no real eigenvalues.   "
},
{
  "id": "subsec-multiplicity",
  "level": "1",
  "url": "subsec-multiplicity.html",
  "type": "Subsection",
  "number": "7.1.3",
  "title": "Multiplicities of Eigenvalues",
  "body": " Multiplicities of Eigenvalues  We look back at the last three examples to see how many eigenvalues a matrix can have. Then we find the eigenvalues of some matrices!    Watch this first. The notes from the video are typed up below.      Eigenvalues of 2x2 Matrices  We've seen that a matrix can have: Two distinct real eigenvalues. For example, has and . One repeated real eigenvalue. For example, only has . Two distinct complex eigenvalues. For example, has no real eigenvalues.    These are the only three possibilities, and it's pretty easy to see why. For a matrix, the characteristic polynomial is always a quadratic. And these are the three types of roots that a quadratic can have!   Algebraic Multiplicity  The algebraic multiplicity of an eigenvalue is its multiplicity as a root of the characteristic equation. In other words, it's the number of times that its factor shows up in the characteristic polynomial.    Finding Multiplicities   State the multiplicity of each eigenvalue.    , where the characteristic equation is  Each factor only shows up once. So has multiplicity , and has multiplicity .    , where the characteristic equation is  The factor shows up twice. So has multiplicity .     A Matrix in Echelon Form   Find the eigenvalues of and their multiplicities.    Subtract along the diagonal, and take the determinant.  This matrix is in echelon form, so the determinant is just the product of the diagonal entries. It's a super easy determinant!     What are the eigenvalues?  Set it equal to . The eigenvalues are , , and . Each one has multiplicity , because each factor only shows up once. Notice that these are exactly the numbers on the diagonal of !     A Matrix That is Not in Echelon Form   Find the eigenvalues of and their multiplicities. This one is more of a computation, so it's good practice with determinants! Try it on your own, and then compare.    Step 1  Use a cofactor expansion along the first row of .       Step 2  Simplify each piece.       Step 3  Every term has a factor of . Factor it out!       Step 4  What are the eigenvalues and their multiplicities?  Set the characteristic polynomial equal to . There are two factors of , so has multiplicity . There is only one factor of , so has multiplicity .      Summary of Main Ideas    The multiplicity of an eigenvalue is how many times its factor shows up in the characteristic polynomial.  A matrix has two distinct real eigenvalues, one repeated real eigenvalue, or two complex eigenvalues.  If a matrix is in echelon form, the eigenvalues are the numbers on the diagonal.       "
},
{
  "id": "video-subsec-multiplicity",
  "level": "2",
  "url": "subsec-multiplicity.html#video-subsec-multiplicity",
  "type": "Figure",
  "number": "7.1.13",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "fact-eigenvalues-2x2",
  "level": "2",
  "url": "subsec-multiplicity.html#fact-eigenvalues-2x2",
  "type": "Fact",
  "number": "7.1.14",
  "title": "Eigenvalues of 2x2 Matrices.",
  "body": " Eigenvalues of 2x2 Matrices  We've seen that a matrix can have: Two distinct real eigenvalues. For example, has and . One repeated real eigenvalue. For example, only has . Two distinct complex eigenvalues. For example, has no real eigenvalues.   "
},
{
  "id": "def-multiplicity",
  "level": "2",
  "url": "subsec-multiplicity.html#def-multiplicity",
  "type": "Definition",
  "number": "7.1.15",
  "title": "Algebraic Multiplicity.",
  "body": " Algebraic Multiplicity  The algebraic multiplicity of an eigenvalue is its multiplicity as a root of the characteristic equation. In other words, it's the number of times that its factor shows up in the characteristic polynomial.  "
},
{
  "id": "ex-multiplicity-2x2",
  "level": "2",
  "url": "subsec-multiplicity.html#ex-multiplicity-2x2",
  "type": "Example",
  "number": "7.1.16",
  "title": "Finding Multiplicities.",
  "body": " Finding Multiplicities   State the multiplicity of each eigenvalue.    , where the characteristic equation is  Each factor only shows up once. So has multiplicity , and has multiplicity .    , where the characteristic equation is  The factor shows up twice. So has multiplicity .   "
},
{
  "id": "ex-eigenvalues-echelon",
  "level": "2",
  "url": "subsec-multiplicity.html#ex-eigenvalues-echelon",
  "type": "Example",
  "number": "7.1.17",
  "title": "A Matrix in Echelon Form.",
  "body": " A Matrix in Echelon Form   Find the eigenvalues of and their multiplicities.    Subtract along the diagonal, and take the determinant.  This matrix is in echelon form, so the determinant is just the product of the diagonal entries. It's a super easy determinant!     What are the eigenvalues?  Set it equal to . The eigenvalues are , , and . Each one has multiplicity , because each factor only shows up once. Notice that these are exactly the numbers on the diagonal of !   "
},
{
  "id": "ex-eigenvalues-3x3",
  "level": "2",
  "url": "subsec-multiplicity.html#ex-eigenvalues-3x3",
  "type": "Example",
  "number": "7.1.18",
  "title": "A Matrix That is Not in Echelon Form.",
  "body": " A Matrix That is Not in Echelon Form   Find the eigenvalues of and their multiplicities. This one is more of a computation, so it's good practice with determinants! Try it on your own, and then compare.    Step 1  Use a cofactor expansion along the first row of .       Step 2  Simplify each piece.       Step 3  Every term has a factor of . Factor it out!       Step 4  What are the eigenvalues and their multiplicities?  Set the characteristic polynomial equal to . There are two factors of , so has multiplicity . There is only one factor of , so has multiplicity .   "
},
{
  "id": "subsec-finding-eigenvectors",
  "level": "1",
  "url": "subsec-finding-eigenvectors.html",
  "type": "Subsection",
  "number": "7.1.4",
  "title": "Finding Eigenvectors",
  "body": " Finding Eigenvectors  We figured out how to find eigenvalues. Now we need to find the eigenvectors that go with them! It turns out we already have all the tools to do this.    Watch this first. The notes from the video are typed up below.     Suppose we know an eigenvalue . We're trying to find where . If we do the same simplifying steps as before, this becomes This is a matrix equation! We have a matrix times an unknown vector, and we know how to turn that into an augmented matrix, like we did in .   Finding the Eigenvectors for an Eigenvalue  Subtract along the diagonal of . Solve the augmented matrix . There are always zeros on the right side! Write the solutions in parametric vector form. The eigenvectors are all of the solutions except  .    Finding One Eigenvector   Given that is an eigenvalue of , find a corresponding eigenvector.    Step 1  Set up the augmented matrix, and row reduce it.  Subtract along the diagonal: Using : Using :     Step 2  Write the solutions in parametric vector form.  The columns go with and , the components of the vector that we're solving for. The second column doesn't have a pivot, so is free. The first row says that , so .     Step 3  Pick one specific eigenvector.  Usually, you can choose anything you want for a free variable. But something is different here! We have to choose a nonzero  , because the zero vector is not allowed to be an eigenvector. So pick your favorite nonzero number! If we choose , we get Any nonzero multiple of this vector is also an eigenvector.     Finding All of the Eigenvectors   Find all eigenvectors corresponding to the eigenvalue for .    Step 1  Set up the augmented matrix, and row reduce it. (You can skip right to this step, because it always works out this way!)  Subtract along the diagonal: Using and :     Step 2  Write the solutions in parametric vector form.  Both and are free. The first row says that . The other rows just say , so they don't tell us anything. If you want to review this step, look back at .    Step 3  So every eigenvector is in . But there is one vector in this span that is not an eigenvector. Which one is it?  It's ! It's in the span, because you could make both weights . But the zero vector is never an eigenvector. So the set of all eigenvectors is , except for .    Just for fun  List a few specific eigenvectors.  Here are three of them: Any linear combination works, as long as it isn't !      Summary of Main Ideas    To find eigenvectors, solve .  To find one eigenvector, pick any nonzero solution.  The set of all eigenvectors for is a span, except for the zero vector.       "
},
{
  "id": "video-subsec-finding-eigenvectors",
  "level": "2",
  "url": "subsec-finding-eigenvectors.html#video-subsec-finding-eigenvectors",
  "type": "Figure",
  "number": "7.1.19",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "alg-eigenvectors",
  "level": "2",
  "url": "subsec-finding-eigenvectors.html#alg-eigenvectors",
  "type": "Algorithm",
  "number": "7.1.20",
  "title": "Finding the Eigenvectors for an Eigenvalue.",
  "body": " Finding the Eigenvectors for an Eigenvalue  Subtract along the diagonal of . Solve the augmented matrix . There are always zeros on the right side! Write the solutions in parametric vector form. The eigenvectors are all of the solutions except  .  "
},
{
  "id": "ex-one-eigenvector",
  "level": "2",
  "url": "subsec-finding-eigenvectors.html#ex-one-eigenvector",
  "type": "Example",
  "number": "7.1.21",
  "title": "Finding One Eigenvector.",
  "body": " Finding One Eigenvector   Given that is an eigenvalue of , find a corresponding eigenvector.    Step 1  Set up the augmented matrix, and row reduce it.  Subtract along the diagonal: Using : Using :     Step 2  Write the solutions in parametric vector form.  The columns go with and , the components of the vector that we're solving for. The second column doesn't have a pivot, so is free. The first row says that , so .     Step 3  Pick one specific eigenvector.  Usually, you can choose anything you want for a free variable. But something is different here! We have to choose a nonzero  , because the zero vector is not allowed to be an eigenvector. So pick your favorite nonzero number! If we choose , we get Any nonzero multiple of this vector is also an eigenvector.   "
},
{
  "id": "ex-all-eigenvectors",
  "level": "2",
  "url": "subsec-finding-eigenvectors.html#ex-all-eigenvectors",
  "type": "Example",
  "number": "7.1.22",
  "title": "Finding All of the Eigenvectors.",
  "body": " Finding All of the Eigenvectors   Find all eigenvectors corresponding to the eigenvalue for .    Step 1  Set up the augmented matrix, and row reduce it. (You can skip right to this step, because it always works out this way!)  Subtract along the diagonal: Using and :     Step 2  Write the solutions in parametric vector form.  Both and are free. The first row says that . The other rows just say , so they don't tell us anything. If you want to review this step, look back at .    Step 3  So every eigenvector is in . But there is one vector in this span that is not an eigenvector. Which one is it?  It's ! It's in the span, because you could make both weights . But the zero vector is never an eigenvector. So the set of all eigenvectors is , except for .    Just for fun  List a few specific eigenvectors.  Here are three of them: Any linear combination works, as long as it isn't !   "
},
{
  "id": "practice-7-1",
  "level": "1",
  "url": "practice-7-1.html",
  "type": "Exercises",
  "number": "7.1.5",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Is It an Eigenvector?   For each one, decide if the vector is an eigenvector. If it is, state the eigenvalue.    Is an eigenvector of ?   Is this a multiple of ? Look at the middle component. There's nothing you can multiply by to get ! So it is not an eigenvector.    Suppose . Is an eigenvector of ?  Yes! , so it is an eigenvector with .    Suppose . Is an eigenvector of ?  No. We would have to multiply the first component by and the second component by . That's not the same scalar!     Which One is True?   One of these is true, and one is false. Explain why!    can be an eigenvalue.  True. It means that for some nonzero vector . So there is a nonzero vector in the null space, which happens exactly when is singular.    can be an eigenvector.  False. We don't allow it, by definition. If we did, then the eigenvalue could be anything! For example, .     Finding Eigenvalues   Find the eigenvalues of each matrix and their multiplicities.     The matrix is in echelon form, so the determinant is the product of the diagonal entries: So has multiplicity , and has multiplicity .      The eigenvalues are and . Each one has multiplicity .     Finding an Eigenvector   Find one specific eigenvector for the matrix corresponding to .    Set up the augmented matrix. What are the solutions?  Subtract along the diagonal: The first column has no pivot, so is free. The second row says that , so . The solutions are     Pick one!  You can choose any nonzero multiple of . So , , and are all correct answers!        "
},
{
  "id": "prac-7-1-check",
  "level": "2",
  "url": "practice-7-1.html#prac-7-1-check",
  "type": "Exercise",
  "number": "7.1.5.1",
  "title": "Is It an Eigenvector?",
  "body": " Is It an Eigenvector?   For each one, decide if the vector is an eigenvector. If it is, state the eigenvalue.    Is an eigenvector of ?   Is this a multiple of ? Look at the middle component. There's nothing you can multiply by to get ! So it is not an eigenvector.    Suppose . Is an eigenvector of ?  Yes! , so it is an eigenvector with .    Suppose . Is an eigenvector of ?  No. We would have to multiply the first component by and the second component by . That's not the same scalar!   "
},
{
  "id": "prac-7-1-zero",
  "level": "2",
  "url": "practice-7-1.html#prac-7-1-zero",
  "type": "Exercise",
  "number": "7.1.5.2",
  "title": "Which One is True?",
  "body": " Which One is True?   One of these is true, and one is false. Explain why!    can be an eigenvalue.  True. It means that for some nonzero vector . So there is a nonzero vector in the null space, which happens exactly when is singular.    can be an eigenvector.  False. We don't allow it, by definition. If we did, then the eigenvalue could be anything! For example, .   "
},
{
  "id": "prac-7-1-eigenvalues",
  "level": "2",
  "url": "practice-7-1.html#prac-7-1-eigenvalues",
  "type": "Exercise",
  "number": "7.1.5.3",
  "title": "Finding Eigenvalues.",
  "body": " Finding Eigenvalues   Find the eigenvalues of each matrix and their multiplicities.     The matrix is in echelon form, so the determinant is the product of the diagonal entries: So has multiplicity , and has multiplicity .      The eigenvalues are and . Each one has multiplicity .   "
},
{
  "id": "prac-7-1-eigenvector",
  "level": "2",
  "url": "practice-7-1.html#prac-7-1-eigenvector",
  "type": "Exercise",
  "number": "7.1.5.4",
  "title": "Finding an Eigenvector.",
  "body": " Finding an Eigenvector   Find one specific eigenvector for the matrix corresponding to .    Set up the augmented matrix. What are the solutions?  Subtract along the diagonal: The first column has no pivot, so is free. The second row says that , so . The solutions are     Pick one!  You can choose any nonzero multiple of . So , , and are all correct answers!   "
},
{
  "id": "homework-7-1",
  "level": "1",
  "url": "homework-7-1.html",
  "type": "Exercises",
  "number": "7.1.6",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Is It an Eigenvector?   A matrix and a vector are given below. Compute the matrix-vector product . Using only this calculation, determine if is an eigenvector of . If is an eigenvector, find the corresponding eigenvalue.    ,  , so is an eigenvector with .    ,  , so is not an eigenvector.    ,  , so is an eigenvector with .     True or False   State whether each statement is true or false.    can be an eigenvector.  False    can be an eigenvalue.  True     The Characteristic Polynomial   Find the characteristic polynomial of each matrix.    . Then find the eigenvalues.  . The eigenvalues are and .    . Use a cofactor expansion. You do not need to find the eigenvalues.      Eigenvalues and Multiplicities   Find the real eigenvalues of each matrix below. Then determine the multiplicity of each eigenvalue.     with multiplicity     with multiplicity , and with multiplicity     Finding Eigenvectors   The matrix has eigenvalues and . Find one specific eigenvector corresponding to , and one specific eigenvector corresponding to .   There are many correct answers. For , one answer is . Any nonzero vector in works. For , one answer is . Any nonzero multiple of it works.       "
},
{
  "id": "hw-7-1-check",
  "level": "2",
  "url": "homework-7-1.html#hw-7-1-check",
  "type": "Exercise",
  "number": "7.1.6.1",
  "title": "Is It an Eigenvector?",
  "body": " Is It an Eigenvector?   A matrix and a vector are given below. Compute the matrix-vector product . Using only this calculation, determine if is an eigenvector of . If is an eigenvector, find the corresponding eigenvalue.    ,  , so is an eigenvector with .    ,  , so is not an eigenvector.    ,  , so is an eigenvector with .   "
},
{
  "id": "hw-7-1-true-false",
  "level": "2",
  "url": "homework-7-1.html#hw-7-1-true-false",
  "type": "Exercise",
  "number": "7.1.6.2",
  "title": "True or False.",
  "body": " True or False   State whether each statement is true or false.    can be an eigenvector.  False    can be an eigenvalue.  True   "
},
{
  "id": "hw-7-1-characteristic",
  "level": "2",
  "url": "homework-7-1.html#hw-7-1-characteristic",
  "type": "Exercise",
  "number": "7.1.6.3",
  "title": "The Characteristic Polynomial.",
  "body": " The Characteristic Polynomial   Find the characteristic polynomial of each matrix.    . Then find the eigenvalues.  . The eigenvalues are and .    . Use a cofactor expansion. You do not need to find the eigenvalues.    "
},
{
  "id": "hw-7-1-multiplicity",
  "level": "2",
  "url": "homework-7-1.html#hw-7-1-multiplicity",
  "type": "Exercise",
  "number": "7.1.6.4",
  "title": "Eigenvalues and Multiplicities.",
  "body": " Eigenvalues and Multiplicities   Find the real eigenvalues of each matrix below. Then determine the multiplicity of each eigenvalue.     with multiplicity     with multiplicity , and with multiplicity   "
},
{
  "id": "hw-7-1-eigenvectors",
  "level": "2",
  "url": "homework-7-1.html#hw-7-1-eigenvectors",
  "type": "Exercise",
  "number": "7.1.6.5",
  "title": "Finding Eigenvectors.",
  "body": " Finding Eigenvectors   The matrix has eigenvalues and . Find one specific eigenvector corresponding to , and one specific eigenvector corresponding to .   There are many correct answers. For , one answer is . Any nonzero vector in works. For , one answer is . Any nonzero multiple of it works.  "
},
{
  "id": "subsec-length",
  "level": "1",
  "url": "subsec-length.html",
  "type": "Subsection",
  "number": "7.2.1",
  "title": "The Dot Product and Length of Vectors",
  "body": " The Dot Product and Length of Vectors  We've seen the dot product before. Now we use it to find the length of a vector!    Watch this first. The notes from the video are typed up below.      Video correction: At 0:24, I say to multiply as a column by as a row. It should be the other way around: , a row times a column!   The Dot Product  The dot product of and is It's also called the scalar product or the inner product , but we'll usually just call it the dot product.   For example, . The answer is a scalar , which is why it's sometimes called the scalar product.   A Dot Product is Also a Matrix Product   If and are column vectors, then also gives you the dot product. Try it out with and ! Then see what happens if you multiply in the other order, .    A row times a column gives us a single number: But a column times a row gives us a whole matrix, which is not the dot product!      The Length of a Vector  The length (or magnitude ) of a vector is Another way to say this is .    Why is This the Length?   Draw in , and use the Pythagorean theorem.    We can draw a right triangle with sides and . The length of is the length of the hypotenuse.   A right triangle in the first quadrant. The horizontal side has length v1, the vertical side has length v2, and the hypotenuse is the vector v.   By the Pythagorean theorem, You can do a similar argument in . So we generalize this to , and just say that this is what length means in higher dimensions!     Finding a Length   Find the length of .    So .     Scaled Length  If is a scalar, then .    The vector v, the vector 2v, which is twice as long in the same direction, and the vector -2v, which is twice as long in the opposite direction.   Why did we bother putting absolute values around ? Because could be negative, but length is never negative! The vector is twice as long as , and so is . So .   Show That It's True   This seems true from the picture, but it's a really good exercise to show it on your own! Use the definition of length.     Take the square root of both sides. Since , we get .     Using Scaled Length   Suppose . Find and .     Now we can use the property: . You could also do this from scratch. You would find the length of , and you would get the same answer!      Summary of Main Ideas    and   The dot product is a scalar, and length is never negative.       "
},
{
  "id": "video-subsec-length",
  "level": "2",
  "url": "subsec-length.html#video-subsec-length",
  "type": "Figure",
  "number": "7.2.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-dot-product-again",
  "level": "2",
  "url": "subsec-length.html#def-dot-product-again",
  "type": "Definition",
  "number": "7.2.2",
  "title": "The Dot Product.",
  "body": " The Dot Product  The dot product of and is It's also called the scalar product or the inner product , but we'll usually just call it the dot product.  "
},
{
  "id": "ex-dot-product-matrix",
  "level": "2",
  "url": "subsec-length.html#ex-dot-product-matrix",
  "type": "Example",
  "number": "7.2.3",
  "title": "A Dot Product is Also a Matrix Product.",
  "body": " A Dot Product is Also a Matrix Product   If and are column vectors, then also gives you the dot product. Try it out with and ! Then see what happens if you multiply in the other order, .    A row times a column gives us a single number: But a column times a row gives us a whole matrix, which is not the dot product!    "
},
{
  "id": "def-length",
  "level": "2",
  "url": "subsec-length.html#def-length",
  "type": "Definition",
  "number": "7.2.4",
  "title": "The Length of a Vector.",
  "body": " The Length of a Vector  The length (or magnitude ) of a vector is Another way to say this is .  "
},
{
  "id": "ex-why-length",
  "level": "2",
  "url": "subsec-length.html#ex-why-length",
  "type": "Example",
  "number": "7.2.5",
  "title": "Why is This the Length?",
  "body": " Why is This the Length?   Draw in , and use the Pythagorean theorem.    We can draw a right triangle with sides and . The length of is the length of the hypotenuse.   A right triangle in the first quadrant. The horizontal side has length v1, the vertical side has length v2, and the hypotenuse is the vector v.   By the Pythagorean theorem, You can do a similar argument in . So we generalize this to , and just say that this is what length means in higher dimensions!   "
},
{
  "id": "ex-length",
  "level": "2",
  "url": "subsec-length.html#ex-length",
  "type": "Example",
  "number": "7.2.6",
  "title": "Finding a Length.",
  "body": " Finding a Length   Find the length of .    So .   "
},
{
  "id": "fact-scaled-length",
  "level": "2",
  "url": "subsec-length.html#fact-scaled-length",
  "type": "Fact",
  "number": "7.2.7",
  "title": "Scaled Length.",
  "body": " Scaled Length  If is a scalar, then .  "
},
{
  "id": "ex-why-scaled-length",
  "level": "2",
  "url": "subsec-length.html#ex-why-scaled-length",
  "type": "Example",
  "number": "7.2.8",
  "title": "Show That It’s True.",
  "body": " Show That It's True   This seems true from the picture, but it's a really good exercise to show it on your own! Use the definition of length.     Take the square root of both sides. Since , we get .   "
},
{
  "id": "ex-scaled-length",
  "level": "2",
  "url": "subsec-length.html#ex-scaled-length",
  "type": "Example",
  "number": "7.2.9",
  "title": "Using Scaled Length.",
  "body": " Using Scaled Length   Suppose . Find and .     Now we can use the property: . You could also do this from scratch. You would find the length of , and you would get the same answer!   "
},
{
  "id": "subsec-unit-vectors",
  "level": "1",
  "url": "subsec-unit-vectors.html",
  "type": "Subsection",
  "number": "7.2.2",
  "title": "Unit Vectors and the Distance Between Vectors",
  "body": " Unit Vectors and the Distance Between Vectors  Now that we know about length, we can talk about vectors with length , and how far apart two vectors are.    Watch this first. The notes from the video are typed up below.      Video correction: At 0:08, I also call this a normal vector. That name usually means a perpendicular vector, so we'll just say unit vector!   Unit Vector  A vector is a unit vector if . Equivalently, , or .   The last version is convenient, because you don't have to deal with any square roots!   Three Unit Vectors   Show that each of these is a unit vector: , , and .    Any standard basis vector is a unit vector, because it clearly has length . You might recognize the other two from the unit circle, so they have length too!   The unit circle with three vectors from the origin to the circle: e1 = (1, 0), v in the first quadrant, and w in the third quadrant.   We can also check with the dot product:       Normalizing a Vector  To get the unit vector in the direction of a nonzero vector , divide by its length: This is called normalizing  .    Finding a Unit Vector   Find the unit vector in the direction of each vector.     We found that . So     Why does this always give you a vector with length ?  We just learned that we can take a scalar out in front:      The length is the square root of the sum of the components squared: So the unit vector is . That's all there is to it!     Distance Between Vectors  The distance between vectors and in is .   This makes sense from a picture. We want to know how far the tips of the vectors are from each other. The vector that goes from to is , so its length is the distance!   Vectors v and w start at the origin. A dashed arrow from the tip of w to the tip of v is labeled v minus w.    Finding a Distance   Compute the distance from to .    Let be the first vector and be the second. Subtract, and then take the length:        Summary of Main Ideas    A unit vector has length , so .  To normalize , divide it by its length.  The distance between and is .       "
},
{
  "id": "video-subsec-unit-vectors",
  "level": "2",
  "url": "subsec-unit-vectors.html#video-subsec-unit-vectors",
  "type": "Figure",
  "number": "7.2.10",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-unit-vector",
  "level": "2",
  "url": "subsec-unit-vectors.html#def-unit-vector",
  "type": "Definition",
  "number": "7.2.11",
  "title": "Unit Vector.",
  "body": " Unit Vector  A vector is a unit vector if . Equivalently, , or .  "
},
{
  "id": "ex-unit-vectors",
  "level": "2",
  "url": "subsec-unit-vectors.html#ex-unit-vectors",
  "type": "Example",
  "number": "7.2.12",
  "title": "Three Unit Vectors.",
  "body": " Three Unit Vectors   Show that each of these is a unit vector: , , and .    Any standard basis vector is a unit vector, because it clearly has length . You might recognize the other two from the unit circle, so they have length too!   The unit circle with three vectors from the origin to the circle: e1 = (1, 0), v in the first quadrant, and w in the third quadrant.   We can also check with the dot product:     "
},
{
  "id": "fact-normalize",
  "level": "2",
  "url": "subsec-unit-vectors.html#fact-normalize",
  "type": "Fact",
  "number": "7.2.13",
  "title": "Normalizing a Vector.",
  "body": " Normalizing a Vector  To get the unit vector in the direction of a nonzero vector , divide by its length: This is called normalizing  .  "
},
{
  "id": "ex-normalize",
  "level": "2",
  "url": "subsec-unit-vectors.html#ex-normalize",
  "type": "Example",
  "number": "7.2.14",
  "title": "Finding a Unit Vector.",
  "body": " Finding a Unit Vector   Find the unit vector in the direction of each vector.     We found that . So     Why does this always give you a vector with length ?  We just learned that we can take a scalar out in front:      The length is the square root of the sum of the components squared: So the unit vector is . That's all there is to it!   "
},
{
  "id": "def-distance",
  "level": "2",
  "url": "subsec-unit-vectors.html#def-distance",
  "type": "Definition",
  "number": "7.2.15",
  "title": "Distance Between Vectors.",
  "body": " Distance Between Vectors  The distance between vectors and in is .  "
},
{
  "id": "ex-distance",
  "level": "2",
  "url": "subsec-unit-vectors.html#ex-distance",
  "type": "Example",
  "number": "7.2.16",
  "title": "Finding a Distance.",
  "body": " Finding a Distance   Compute the distance from to .    Let be the first vector and be the second. Subtract, and then take the length:     "
},
{
  "id": "subsec-projections",
  "level": "1",
  "url": "subsec-projections.html",
  "type": "Subsection",
  "number": "7.2.3",
  "title": "Projections onto Vectors",
  "body": " Projections onto Vectors  What does a dot product actually tell you? It measures how much of one vector lies in the direction of another! We use this to project a vector onto another vector.    Watch this first. The notes from the video are typed up below.      Dotting with the Standard Basis Vectors   Let . Compute and . What do you notice?      We get the first coordinate and the second coordinate of !    So tells us how much of lies in the direction of . If we multiply that number by , we get the projection of onto .   The vector v = (v1, v2) and its projection straight down onto the x-axis, which is the vector (v1, 0).   From the picture, the projection of onto is . Why would we write it in this more complicated way? Because this form is going to generalize to other vectors!   Projection onto a Unit Vector  Suppose is a vector in , and is any unit vector in . The (orthogonal) projection of onto is The number measures the amount of in the direction of .    A unit vector u with a dashed line through it. The vector v projects onto the line in the same direction as u. The vector w projects onto the line in the opposite direction.   Notice that projects onto the negative direction of , and that's totally fine! It just means the dot product is negative.   Where Does This Formula Come From?   Here's an outline of why this works in . The trick is to rotate the picture we already have!    Dot products don't change when you rotate. If we rotate and by the same angle to get and , then . As a challenge, try to show this! Use the rotation matrix from .  Multiply by the rotation matrix to get Now take the dot product. The terms with all cancel out, and we're left with This works because !    Now rotate the picture. Start with the projection of onto . Rotate it so that becomes the unit vector , and becomes a vector . What is the projection of onto ?  The projection has the same length as before, which was , and now it goes in the direction of . So it's . But dot products don't change when you rotate, so . That gives us , which is our formula!   Two graphs. On the left, v is projected onto e1, along the x-axis. On the right, the whole picture is rotated, so w is projected onto a unit vector u.     We showed this in , and then we just take it as the definition of a projection in higher dimensions.   Projecting onto a Unit Vector   Compute the projection of onto the unit vector .    Step 1  How much of lies in the direction of ?  Move the scalar out in front, and then take the dot product:     Step 2  Multiply that number by .        Projection onto Any Vector or Line  Suppose is a nonzero vector (not necessarily a unit vector). Then the projection of onto is This is also called the projection of onto the line in the direction of .    A line through the origin in the direction of w. The vector v is projected onto this line, and the projection is longer than w.    Why Do We Divide by the Length Squared?   The idea is the same, but we need a unit vector. How can we get one from ?    Projecting onto is the same as projecting onto the unit vector , because they're on the same line. So use the formula we already have: The length shows up twice, so it gets squared!     Projecting onto a Line   Compute the projection of onto the line in the direction of the vector .    Step 1  Find and .    We're squaring the length, so there are no square roots!    Step 2  Plug everything into the formula.       Summary of Main Ideas    tells you how much of goes in the direction of the unit vector .  For a unit vector, .  For any nonzero vector, .       "
},
{
  "id": "video-subsec-projections",
  "level": "2",
  "url": "subsec-projections.html#video-subsec-projections",
  "type": "Figure",
  "number": "7.2.17",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-dot-standard",
  "level": "2",
  "url": "subsec-projections.html#ex-dot-standard",
  "type": "Example",
  "number": "7.2.18",
  "title": "Dotting with the Standard Basis Vectors.",
  "body": " Dotting with the Standard Basis Vectors   Let . Compute and . What do you notice?      We get the first coordinate and the second coordinate of !   "
},
{
  "id": "subsec-projections-5",
  "level": "2",
  "url": "subsec-projections.html#subsec-projections-5",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "projection "
},
{
  "id": "def-projection-unit",
  "level": "2",
  "url": "subsec-projections.html#def-projection-unit",
  "type": "Definition",
  "number": "7.2.19",
  "title": "Projection onto a Unit Vector.",
  "body": " Projection onto a Unit Vector  Suppose is a vector in , and is any unit vector in . The (orthogonal) projection of onto is The number measures the amount of in the direction of .  "
},
{
  "id": "ex-why-projection",
  "level": "2",
  "url": "subsec-projections.html#ex-why-projection",
  "type": "Example",
  "number": "7.2.20",
  "title": "Where Does This Formula Come From?",
  "body": " Where Does This Formula Come From?   Here's an outline of why this works in . The trick is to rotate the picture we already have!    Dot products don't change when you rotate. If we rotate and by the same angle to get and , then . As a challenge, try to show this! Use the rotation matrix from .  Multiply by the rotation matrix to get Now take the dot product. The terms with all cancel out, and we're left with This works because !    Now rotate the picture. Start with the projection of onto . Rotate it so that becomes the unit vector , and becomes a vector . What is the projection of onto ?  The projection has the same length as before, which was , and now it goes in the direction of . So it's . But dot products don't change when you rotate, so . That gives us , which is our formula!   Two graphs. On the left, v is projected onto e1, along the x-axis. On the right, the whole picture is rotated, so w is projected onto a unit vector u.    "
},
{
  "id": "ex-projection-unit",
  "level": "2",
  "url": "subsec-projections.html#ex-projection-unit",
  "type": "Example",
  "number": "7.2.21",
  "title": "Projecting onto a Unit Vector.",
  "body": " Projecting onto a Unit Vector   Compute the projection of onto the unit vector .    Step 1  How much of lies in the direction of ?  Move the scalar out in front, and then take the dot product:     Step 2  Multiply that number by .      "
},
{
  "id": "fact-projection-line",
  "level": "2",
  "url": "subsec-projections.html#fact-projection-line",
  "type": "Fact",
  "number": "7.2.22",
  "title": "Projection onto Any Vector or Line.",
  "body": " Projection onto Any Vector or Line  Suppose is a nonzero vector (not necessarily a unit vector). Then the projection of onto is This is also called the projection of onto the line in the direction of .  "
},
{
  "id": "ex-why-projection-line",
  "level": "2",
  "url": "subsec-projections.html#ex-why-projection-line",
  "type": "Example",
  "number": "7.2.23",
  "title": "Why Do We Divide by the Length Squared?",
  "body": " Why Do We Divide by the Length Squared?   The idea is the same, but we need a unit vector. How can we get one from ?    Projecting onto is the same as projecting onto the unit vector , because they're on the same line. So use the formula we already have: The length shows up twice, so it gets squared!   "
},
{
  "id": "ex-projection-line",
  "level": "2",
  "url": "subsec-projections.html#ex-projection-line",
  "type": "Example",
  "number": "7.2.24",
  "title": "Projecting onto a Line.",
  "body": " Projecting onto a Line   Compute the projection of onto the line in the direction of the vector .    Step 1  Find and .    We're squaring the length, so there are no square roots!    Step 2  Plug everything into the formula.    "
},
{
  "id": "subsec-orthogonality",
  "level": "1",
  "url": "subsec-orthogonality.html",
  "type": "Subsection",
  "number": "7.2.4",
  "title": "Orthogonality and Orthonormal Sets",
  "body": " Orthogonality and Orthonormal Sets  We use projections to figure out when two vectors are perpendicular. Then we look at whole sets of vectors that are all perpendicular to each other!    Watch this first. The notes from the video are typed up below.      Orthogonal Vectors  Two vectors are orthogonal (or perpendicular ) if . We write this as .    Why is the Dot Product 0?   Suppose and make a right angle. What is the projection of onto ?     Vectors v and w start at the same point and make a right angle.   If you project onto , you just get the zero vector. None of lies in the direction of ! Look at the formula for the projection. The only way that can happen is if .    This is clear from the picture in and . But what would it mean for vectors to be perpendicular in higher dimensions? We can't see that! So we take this as the definition of orthogonality.   Which Vectors are Orthogonal?   Let , , and . Which vectors are orthogonal to each other?    Take the dot product of each pair, and see if it's :  , so and are orthogonal.  , so and are orthogonal.  , so and are not orthogonal.       Orthogonal and Orthonormal Sets   An orthogonal set is a collection of vectors that are all orthogonal to each other. An orthonormal set is an orthogonal set where each vector is also a unit vector .    For example, the standard basis vectors form an orthonormal set in . They all make right angles with each other, and they all have length . If you rotate all three of them together, you get another orthonormal set!   Orthogonal, Orthonormal, or Neither?   Determine if each set is orthogonal or orthonormal. If it is orthogonal but not orthonormal, normalize each vector to make an orthonormal set. Try these on your own, and then check your answers!     We have to check every pair:  First and second:  First and third:  Second and third:  The last one is not , so this is not an orthogonal set .     There is only one pair, and . So it's an orthogonal set. Now check the lengths:  They're both unit vectors, so the set is orthonormal !     The dot product is , so it's an orthogonal set. The lengths are and These are not , so the set is orthogonal, but not orthonormal .  To normalize, divide each vector by its length. Dividing by is the same as multiplying by , and dividing by is the same as multiplying by . So our orthonormal set is       Summary of Main Ideas    and are orthogonal when .  To check if a set is orthogonal, check every pair.  An orthonormal set is orthogonal, and every vector has length .       "
},
{
  "id": "video-subsec-orthogonality",
  "level": "2",
  "url": "subsec-orthogonality.html#video-subsec-orthogonality",
  "type": "Figure",
  "number": "7.2.25",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-orthogonal",
  "level": "2",
  "url": "subsec-orthogonality.html#def-orthogonal",
  "type": "Definition",
  "number": "7.2.26",
  "title": "Orthogonal Vectors.",
  "body": " Orthogonal Vectors  Two vectors are orthogonal (or perpendicular ) if . We write this as .  "
},
{
  "id": "ex-why-orthogonal",
  "level": "2",
  "url": "subsec-orthogonality.html#ex-why-orthogonal",
  "type": "Example",
  "number": "7.2.27",
  "title": "Why is the Dot Product 0?",
  "body": " Why is the Dot Product 0?   Suppose and make a right angle. What is the projection of onto ?     Vectors v and w start at the same point and make a right angle.   If you project onto , you just get the zero vector. None of lies in the direction of ! Look at the formula for the projection. The only way that can happen is if .   "
},
{
  "id": "ex-orthogonal-pairs",
  "level": "2",
  "url": "subsec-orthogonality.html#ex-orthogonal-pairs",
  "type": "Example",
  "number": "7.2.28",
  "title": "Which Vectors are Orthogonal?",
  "body": " Which Vectors are Orthogonal?   Let , , and . Which vectors are orthogonal to each other?    Take the dot product of each pair, and see if it's :  , so and are orthogonal.  , so and are orthogonal.  , so and are not orthogonal.     "
},
{
  "id": "def-orthogonal-set",
  "level": "2",
  "url": "subsec-orthogonality.html#def-orthogonal-set",
  "type": "Definition",
  "number": "7.2.29",
  "title": "Orthogonal and Orthonormal Sets.",
  "body": " Orthogonal and Orthonormal Sets   An orthogonal set is a collection of vectors that are all orthogonal to each other. An orthonormal set is an orthogonal set where each vector is also a unit vector .   "
},
{
  "id": "ex-orthonormal-sets",
  "level": "2",
  "url": "subsec-orthogonality.html#ex-orthonormal-sets",
  "type": "Example",
  "number": "7.2.30",
  "title": "Orthogonal, Orthonormal, or Neither?",
  "body": " Orthogonal, Orthonormal, or Neither?   Determine if each set is orthogonal or orthonormal. If it is orthogonal but not orthonormal, normalize each vector to make an orthonormal set. Try these on your own, and then check your answers!     We have to check every pair:  First and second:  First and third:  Second and third:  The last one is not , so this is not an orthogonal set .     There is only one pair, and . So it's an orthogonal set. Now check the lengths:  They're both unit vectors, so the set is orthonormal !     The dot product is , so it's an orthogonal set. The lengths are and These are not , so the set is orthogonal, but not orthonormal .  To normalize, divide each vector by its length. Dividing by is the same as multiplying by , and dividing by is the same as multiplying by . So our orthonormal set is    "
},
{
  "id": "practice-7-2",
  "level": "1",
  "url": "practice-7-2.html",
  "type": "Exercises",
  "number": "7.2.5",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Length and Projection   Suppose and .    Compute the lengths of and .    So is a unit vector! (You can also write as .)    Compute .  Since is a unit vector, we can use the simpler formula. First, find the dot product: Then multiply it by :      Distance and Unit Vectors   Let and .    Find the distance from to .  First, . The distance is    Find the unit vector in the direction of .  We already know that the length is , so divide by to get .     Projecting onto a Line   Find the projection of onto the line in the direction of .    Here is not a unit vector, so we need the general formula. We have and . So      Orthogonal or Orthonormal?   Consider the set .    Show that this is an orthogonal set.  Check every pair:  First and second:  First and third:  Second and third:  They're all , so it's an orthogonal set.    Is it orthonormal? If not, normalize the vectors.  No. Each vector has length . Divide each one by to get the orthonormal set         "
},
{
  "id": "prac-7-2-length-projection",
  "level": "2",
  "url": "practice-7-2.html#prac-7-2-length-projection",
  "type": "Exercise",
  "number": "7.2.5.1",
  "title": "Length and Projection.",
  "body": " Length and Projection   Suppose and .    Compute the lengths of and .    So is a unit vector! (You can also write as .)    Compute .  Since is a unit vector, we can use the simpler formula. First, find the dot product: Then multiply it by :    "
},
{
  "id": "prac-7-2-distance",
  "level": "2",
  "url": "practice-7-2.html#prac-7-2-distance",
  "type": "Exercise",
  "number": "7.2.5.2",
  "title": "Distance and Unit Vectors.",
  "body": " Distance and Unit Vectors   Let and .    Find the distance from to .  First, . The distance is    Find the unit vector in the direction of .  We already know that the length is , so divide by to get .   "
},
{
  "id": "prac-7-2-projection-line",
  "level": "2",
  "url": "practice-7-2.html#prac-7-2-projection-line",
  "type": "Exercise",
  "number": "7.2.5.3",
  "title": "Projecting onto a Line.",
  "body": " Projecting onto a Line   Find the projection of onto the line in the direction of .    Here is not a unit vector, so we need the general formula. We have and . So    "
},
{
  "id": "prac-7-2-orthogonal-set",
  "level": "2",
  "url": "practice-7-2.html#prac-7-2-orthogonal-set",
  "type": "Exercise",
  "number": "7.2.5.4",
  "title": "Orthogonal or Orthonormal?",
  "body": " Orthogonal or Orthonormal?   Consider the set .    Show that this is an orthogonal set.  Check every pair:  First and second:  First and third:  Second and third:  They're all , so it's an orthogonal set.    Is it orthonormal? If not, normalize the vectors.  No. Each vector has length . Divide each one by to get the orthonormal set    "
},
{
  "id": "homework-7-2",
  "level": "1",
  "url": "homework-7-2.html",
  "type": "Exercises",
  "number": "7.2.6",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Length and Distance   Suppose and . Compute each of the following.    The length of and the length of  and    The distance from to      Finding a Unit Vector   Find the unit vector in the direction of .      Projecting onto a Unit Vector   Suppose and .    Verify that is a unit vector.     Compute , the projection of onto .      Projecting onto a Line   Compute the orthogonal projection of onto the line through and the origin.      True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    For any vector in , .  True    If , then .  False    The projection of onto always points in the same direction as .  False     Orthogonal, Orthonormal, or Neither?   Determine if each set is orthogonal, orthonormal, or neither. If it is orthogonal, normalize the vectors to produce an orthonormal set.     Orthogonal. Normalized, the vectors are and .     Neither     Orthonormal        "
},
{
  "id": "hw-7-2-length",
  "level": "2",
  "url": "homework-7-2.html#hw-7-2-length",
  "type": "Exercise",
  "number": "7.2.6.1",
  "title": "Length and Distance.",
  "body": " Length and Distance   Suppose and . Compute each of the following.    The length of and the length of  and    The distance from to    "
},
{
  "id": "hw-7-2-normalize",
  "level": "2",
  "url": "homework-7-2.html#hw-7-2-normalize",
  "type": "Exercise",
  "number": "7.2.6.2",
  "title": "Finding a Unit Vector.",
  "body": " Finding a Unit Vector   Find the unit vector in the direction of .    "
},
{
  "id": "hw-7-2-projection-unit",
  "level": "2",
  "url": "homework-7-2.html#hw-7-2-projection-unit",
  "type": "Exercise",
  "number": "7.2.6.3",
  "title": "Projecting onto a Unit Vector.",
  "body": " Projecting onto a Unit Vector   Suppose and .    Verify that is a unit vector.     Compute , the projection of onto .    "
},
{
  "id": "hw-7-2-projection-line",
  "level": "2",
  "url": "homework-7-2.html#hw-7-2-projection-line",
  "type": "Exercise",
  "number": "7.2.6.4",
  "title": "Projecting onto a Line.",
  "body": " Projecting onto a Line   Compute the orthogonal projection of onto the line through and the origin.    "
},
{
  "id": "hw-7-2-true-false",
  "level": "2",
  "url": "homework-7-2.html#hw-7-2-true-false",
  "type": "Exercise",
  "number": "7.2.6.5",
  "title": "True or False.",
  "body": " True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    For any vector in , .  True    If , then .  False    The projection of onto always points in the same direction as .  False   "
},
{
  "id": "hw-7-2-sets",
  "level": "2",
  "url": "homework-7-2.html#hw-7-2-sets",
  "type": "Exercise",
  "number": "7.2.6.6",
  "title": "Orthogonal, Orthonormal, or Neither?",
  "body": " Orthogonal, Orthonormal, or Neither?   Determine if each set is orthogonal, orthonormal, or neither. If it is orthogonal, normalize the vectors to produce an orthonormal set.     Orthogonal. Normalized, the vectors are and .     Neither     Orthonormal   "
},
{
  "id": "subsec-orthonormal-basis",
  "level": "1",
  "url": "subsec-orthonormal-basis.html",
  "type": "Subsection",
  "number": "8.1.1",
  "title": "Orthonormal Basis",
  "body": " Orthonormal Basis  This is a special type of basis, and it saves you a lot of work! We review what a basis is first, and then we see what happens when the basis is also an orthonormal set.    Watch this first. The notes from the video are typed up below.     Let's review! A basis  for a subspace in satisfies two properties:   The span of the vectors is . The vectors are linearly independent.   Since there are vectors in the basis, is a -dimensional space living in . There's another way to look at it, too. If you take any in , it can be written uniquely as a linear combination of the basis vectors: We talked about this in .   Orthogonal and Orthonormal Bases   An orthogonal basis for a subspace is a basis for that is also an orthogonal set. An orthonormal basis for a subspace is a basis for that is also an orthonormal set.     Orthogonal Sets are Linearly Independent  If a set is orthogonal, then it is automatically linearly independent (as long as none of the vectors is ). So an orthogonal or orthonormal set of nonzero vectors is always a basis for the subspace that it spans.    Two Examples of Orthonormal Bases   Explain why each set is an orthonormal basis.    for  We already know that the standard basis vectors form a basis for . They all have length , and they are all perpendicular to each other. So this is an orthonormal basis!    for  We showed in that this is an orthonormal set. So we get for free that the vectors are linearly independent. There are two of them, so they span a two-dimensional space, which is all of .   The vectors (0.8, 0.6) and (-0.6, 0.8) both have length 1, and they make a right angle.     So why is an orthonormal basis so nice? It gives us a super quick way to find the weights in a linear combination!   Weights with an Orthonormal Basis  Suppose is an orthonormal basis for a subspace , and is in . If , then    Here's the intuition. The dot product measures how much of lies in the direction. So that's exactly the weight that we should give to !  When we had a basis that wasn't orthonormal, we had to turn this into an augmented matrix and solve it. That can be a lot of work! Now we just take some dot products.   Why Does This Work?   Write . What happens when you dot both sides with ?    Distribute the dot product over the sum: The vectors are orthogonal, so , and the same thing happens for every other term where the vectors are different. And , because they're unit vectors. So all of the terms disappear except for one, and we're left with !      Summary of Main Ideas    An orthonormal basis is a basis where the vectors are all perpendicular to each other and all have length .  Orthogonal sets of nonzero vectors are automatically linearly independent.  With an orthonormal basis, the weight on is just . No augmented matrix needed!       "
},
{
  "id": "video-subsec-orthonormal-basis",
  "level": "2",
  "url": "subsec-orthonormal-basis.html#video-subsec-orthonormal-basis",
  "type": "Figure",
  "number": "8.1.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "subsec-orthonormal-basis-4",
  "level": "2",
  "url": "subsec-orthonormal-basis.html#subsec-orthonormal-basis-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "basis "
},
{
  "id": "def-orthonormal-basis",
  "level": "2",
  "url": "subsec-orthonormal-basis.html#def-orthonormal-basis",
  "type": "Definition",
  "number": "8.1.2",
  "title": "Orthogonal and Orthonormal Bases.",
  "body": " Orthogonal and Orthonormal Bases   An orthogonal basis for a subspace is a basis for that is also an orthogonal set. An orthonormal basis for a subspace is a basis for that is also an orthonormal set.   "
},
{
  "id": "fact-orthogonal-independent",
  "level": "2",
  "url": "subsec-orthonormal-basis.html#fact-orthogonal-independent",
  "type": "Fact",
  "number": "8.1.3",
  "title": "Orthogonal Sets are Linearly Independent.",
  "body": " Orthogonal Sets are Linearly Independent  If a set is orthogonal, then it is automatically linearly independent (as long as none of the vectors is ). So an orthogonal or orthonormal set of nonzero vectors is always a basis for the subspace that it spans.  "
},
{
  "id": "ex-orthonormal-bases",
  "level": "2",
  "url": "subsec-orthonormal-basis.html#ex-orthonormal-bases",
  "type": "Example",
  "number": "8.1.4",
  "title": "Two Examples of Orthonormal Bases.",
  "body": " Two Examples of Orthonormal Bases   Explain why each set is an orthonormal basis.    for  We already know that the standard basis vectors form a basis for . They all have length , and they are all perpendicular to each other. So this is an orthonormal basis!    for  We showed in that this is an orthonormal set. So we get for free that the vectors are linearly independent. There are two of them, so they span a two-dimensional space, which is all of .   The vectors (0.8, 0.6) and (-0.6, 0.8) both have length 1, and they make a right angle.    "
},
{
  "id": "thm-orthonormal-weights",
  "level": "2",
  "url": "subsec-orthonormal-basis.html#thm-orthonormal-weights",
  "type": "Theorem",
  "number": "8.1.5",
  "title": "Weights with an Orthonormal Basis.",
  "body": " Weights with an Orthonormal Basis  Suppose is an orthonormal basis for a subspace , and is in . If , then   "
},
{
  "id": "ex-why-orthonormal-weights",
  "level": "2",
  "url": "subsec-orthonormal-basis.html#ex-why-orthonormal-weights",
  "type": "Example",
  "number": "8.1.6",
  "title": "Why Does This Work?",
  "body": " Why Does This Work?   Write . What happens when you dot both sides with ?    Distribute the dot product over the sum: The vectors are orthogonal, so , and the same thing happens for every other term where the vectors are different. And , because they're unit vectors. So all of the terms disappear except for one, and we're left with !   "
},
{
  "id": "subsec-orthonormal-example",
  "level": "1",
  "url": "subsec-orthonormal-example.html",
  "type": "Subsection",
  "number": "8.1.2",
  "title": "Writing a Vector in Terms of an Orthonormal Basis",
  "body": " Writing a Vector in Terms of an Orthonormal Basis  We rewrite the formula from the last page using projections, and then we work through an example.    Watch this first. The notes from the video are typed up below.      A Vector is the Sum of Its Projections  If is an orthonormal basis for , and is in , then    Why? Look at the first term of the linear combination. We just learned that , so . That should look familiar! Since is a unit vector, this is the projection of onto . The same thing works for every term. So to write as a linear combination of an orthonormal basis, we project onto each basis vector , and then add them up.   Using an Orthonormal Basis   Consider this orthonormal basis for : Write as a linear combination of , , and .    Step 1  Project onto .  All of these are unit vectors, so we don't have to divide by any lengths! So .    Step 2  Project onto .   So . We can leave it like this, instead of writing out .    Step 3  Project onto . Try this one on your own first!   So .    Step 4  Add them up!  Each projection tells us how much of goes in the direction of that basis vector. Put them together to get Let's check it! The three pieces are , , and . They add up to .      Summary of Main Ideas    To write a vector in terms of an orthonormal basis, project it onto each basis vector, and add up the projections.  The basis vectors have length , so you never have to divide.       "
},
{
  "id": "video-subsec-orthonormal-example",
  "level": "2",
  "url": "subsec-orthonormal-example.html#video-subsec-orthonormal-example",
  "type": "Figure",
  "number": "8.1.7",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "fact-sum-of-projections",
  "level": "2",
  "url": "subsec-orthonormal-example.html#fact-sum-of-projections",
  "type": "Fact",
  "number": "8.1.8",
  "title": "A Vector is the Sum of Its Projections.",
  "body": " A Vector is the Sum of Its Projections  If is an orthonormal basis for , and is in , then   "
},
{
  "id": "ex-orthonormal-combination",
  "level": "2",
  "url": "subsec-orthonormal-example.html#ex-orthonormal-combination",
  "type": "Example",
  "number": "8.1.9",
  "title": "Using an Orthonormal Basis.",
  "body": " Using an Orthonormal Basis   Consider this orthonormal basis for : Write as a linear combination of , , and .    Step 1  Project onto .  All of these are unit vectors, so we don't have to divide by any lengths! So .    Step 2  Project onto .   So . We can leave it like this, instead of writing out .    Step 3  Project onto . Try this one on your own first!   So .    Step 4  Add them up!  Each projection tells us how much of goes in the direction of that basis vector. Put them together to get Let's check it! The three pieces are , , and . They add up to .   "
},
{
  "id": "practice-8-1",
  "level": "1",
  "url": "practice-8-1.html",
  "type": "Exercises",
  "number": "8.1.3",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Finding the Weights   Suppose and .    Justify why is an orthonormal basis for .  First, show that it's an orthonormal set. The vectors are orthogonal, because . They both have length , because for each one.  Next, explain why it's a basis for . An orthonormal set is automatically linearly independent. Two linearly independent vectors in span all of , so it's a basis.    Write as a linear combination of and using dot products.  The weights are  So . No augmented matrix needed!        "
},
{
  "id": "prac-8-1-weights",
  "level": "2",
  "url": "practice-8-1.html#prac-8-1-weights",
  "type": "Exercise",
  "number": "8.1.3.1",
  "title": "Finding the Weights.",
  "body": " Finding the Weights   Suppose and .    Justify why is an orthonormal basis for .  First, show that it's an orthonormal set. The vectors are orthogonal, because . They both have length , because for each one.  Next, explain why it's a basis for . An orthonormal set is automatically linearly independent. Two linearly independent vectors in span all of , so it's a basis.    Write as a linear combination of and using dot products.  The weights are  So . No augmented matrix needed!   "
},
{
  "id": "homework-8-1",
  "level": "1",
  "url": "homework-8-1.html",
  "type": "Exercises",
  "number": "8.1.4",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    An Orthonormal Basis for the Plane   Suppose and .    Justify why form an orthonormal basis for .  The dot product is , and both lengths are , so it is an orthonormal set. That makes the vectors linearly independent, and two linearly independent vectors span .    Write as a linear combination of and using dot products.      An Orthonormal Basis for Three-Dimensional Space   Consider this orthonormal basis for :     Write as a linear combination of , , and using dot products.     One of the weights is . What does that tell you about and that basis vector?  They are orthogonal.        "
},
{
  "id": "hw-8-1-r2",
  "level": "2",
  "url": "homework-8-1.html#hw-8-1-r2",
  "type": "Exercise",
  "number": "8.1.4.1",
  "title": "An Orthonormal Basis for the Plane.",
  "body": " An Orthonormal Basis for the Plane   Suppose and .    Justify why form an orthonormal basis for .  The dot product is , and both lengths are , so it is an orthonormal set. That makes the vectors linearly independent, and two linearly independent vectors span .    Write as a linear combination of and using dot products.    "
},
{
  "id": "hw-8-1-r3",
  "level": "2",
  "url": "homework-8-1.html#hw-8-1-r3",
  "type": "Exercise",
  "number": "8.1.4.2",
  "title": "An Orthonormal Basis for Three-Dimensional Space.",
  "body": " An Orthonormal Basis for Three-Dimensional Space   Consider this orthonormal basis for :     Write as a linear combination of , , and using dot products.     One of the weights is . What does that tell you about and that basis vector?  They are orthogonal.   "
},
{
  "id": "subsec-eigenspaces",
  "level": "1",
  "url": "subsec-eigenspaces.html",
  "type": "Subsection",
  "number": "8.2.1",
  "title": "Eigenspaces",
  "body": " Eigenspaces  We collect all of the eigenvectors for one eigenvalue into a single space. We'll use this to build another special type of basis!    Watch this first. The notes from the video are typed up below.      Video correction: At 0:33, the eigenspace is all solutions to , not . The determinant equation gives the eigenvalues!   Eigenspace  Suppose is an eigenvalue of . The eigenspace corresponding to is the set containing all corresponding eigenvectors, as well as . That is, the eigenspace is the set of all solutions to    The zero vector is never an eigenvector, but it is in the eigenspace. This makes things easier, because the solutions are always a span, and a span automatically includes .   Finding Eigenspaces   Find all eigenvalues and corresponding eigenspaces of . We'll focus on the main steps, since we already know how to do each one.    Step 1  Find the eigenvalues.  The characteristic equation simplifies to so the eigenvalues are and . (If you want to review how to do this, look back at and .)    Step 2  Find the eigenspace for .  Subtract along the diagonal, and solve the augmented matrix. We did this exact one in ! The solutions are These are all eigenvectors, except for when . The eigenspace includes the zero vector too, so it's just the whole span:     Step 3  Find the eigenspace for .  It's the same exact procedure! Subtract along the diagonal: Using and : Using and : Using and : Using : So is free, and and . If we let , then . The eigenspace is .      Summary of Main Ideas    The eigenspace for is all of the eigenvectors, plus the zero vector.  To find it, solve , and take the span of the vectors in the parametric vector form.  Each eigenvalue has its own eigenspace.       "
},
{
  "id": "video-subsec-eigenspaces",
  "level": "2",
  "url": "subsec-eigenspaces.html#video-subsec-eigenspaces",
  "type": "Figure",
  "number": "8.2.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-eigenspace",
  "level": "2",
  "url": "subsec-eigenspaces.html#def-eigenspace",
  "type": "Definition",
  "number": "8.2.2",
  "title": "Eigenspace.",
  "body": " Eigenspace  Suppose is an eigenvalue of . The eigenspace corresponding to is the set containing all corresponding eigenvectors, as well as . That is, the eigenspace is the set of all solutions to   "
},
{
  "id": "ex-eigenspaces",
  "level": "2",
  "url": "subsec-eigenspaces.html#ex-eigenspaces",
  "type": "Example",
  "number": "8.2.3",
  "title": "Finding Eigenspaces.",
  "body": " Finding Eigenspaces   Find all eigenvalues and corresponding eigenspaces of . We'll focus on the main steps, since we already know how to do each one.    Step 1  Find the eigenvalues.  The characteristic equation simplifies to so the eigenvalues are and . (If you want to review how to do this, look back at and .)    Step 2  Find the eigenspace for .  Subtract along the diagonal, and solve the augmented matrix. We did this exact one in ! The solutions are These are all eigenvectors, except for when . The eigenspace includes the zero vector too, so it's just the whole span:     Step 3  Find the eigenspace for .  It's the same exact procedure! Subtract along the diagonal: Using and : Using and : Using and : Using : So is free, and and . If we let , then . The eigenspace is .   "
},
{
  "id": "subsec-eigenbasis",
  "level": "1",
  "url": "subsec-eigenbasis.html",
  "type": "Subsection",
  "number": "8.2.2",
  "title": "Eigenbasis",
  "body": " Eigenbasis  Sometimes we can make a whole basis for using only eigenvectors! We see how to tell when this is possible.    Watch this first. The notes from the video are typed up below.      Video correction: At 5:26, I switched the two eigenspaces. For it is the span of , and for it is the span of . The answer is the same: there is no eigenbasis!   Linearly Independent Eigenvectors  Eigenvectors corresponding to distinct eigenvalues are linearly independent. Even more, different eigenspaces only have the zero vector in common.  So if you combine the basis vectors from all of the different eigenspaces, that set is always linearly independent . This means the dimension of the span of the eigenvectors is equal to the sum of the dimensions of the eigenspaces.   That was a lot of theory! We're not going to go into why it's true. Let's just see how to use it.   Finding the Span of the Eigenvectors   Determine the span of the eigenvectors of .    We already found the eigenspaces of this matrix:  For , it's .  For , it's .  Put all of those vectors together: We know this set is linearly independent, because of how we made it. So we have three linearly independent vectors, which means that the dimension is . And a three-dimensional span living in has to be all of !     Eigenbasis  Suppose is an matrix. If there is a collection of eigenvectors of that form a basis for , then this basis is called an eigenbasis for .   So in the last example, is an eigenbasis for . They're all eigenvectors of , and they form a basis for .   An Eigenbasis Does Not Always Exist   Let . Can you form an eigenbasis for with eigenvectors of ?    Step 1  Find the eigenvalues.  The matrix is in echelon form, so the determinant is very easy: The eigenvalues are and .    Step 2  Find the eigenspace for .  We subtract along the diagonal, so nothing changes: The second row says that , and is free. Then the first row says that . So the eigenspace is .    Step 3  Find the eigenspace for .  Subtract along the diagonal: The last row says that , and then the second row says that . The first column doesn't have a pivot, so is free. The eigenspace is .    Step 4  What is the span of the eigenvectors? See if you can answer the question before you open this!  The span of the eigenvectors is . There are only two vectors, so it's two-dimensional. It can't be all of ! So no , we cannot form an eigenbasis for .      Summary of Main Ideas    An eigenbasis is a basis made out of eigenvectors.  Put together the basis vectors from every eigenspace. They are always linearly independent, so you just have to count them!  If there are of them, you have an eigenbasis for . If there are fewer than , then there is no eigenbasis.       "
},
{
  "id": "video-subsec-eigenbasis",
  "level": "2",
  "url": "subsec-eigenbasis.html#video-subsec-eigenbasis",
  "type": "Figure",
  "number": "8.2.4",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-independent-eigenvectors",
  "level": "2",
  "url": "subsec-eigenbasis.html#thm-independent-eigenvectors",
  "type": "Theorem",
  "number": "8.2.5",
  "title": "Linearly Independent Eigenvectors.",
  "body": " Linearly Independent Eigenvectors  Eigenvectors corresponding to distinct eigenvalues are linearly independent. Even more, different eigenspaces only have the zero vector in common.  So if you combine the basis vectors from all of the different eigenspaces, that set is always linearly independent . This means the dimension of the span of the eigenvectors is equal to the sum of the dimensions of the eigenspaces.  "
},
{
  "id": "ex-span-eigenvectors",
  "level": "2",
  "url": "subsec-eigenbasis.html#ex-span-eigenvectors",
  "type": "Example",
  "number": "8.2.6",
  "title": "Finding the Span of the Eigenvectors.",
  "body": " Finding the Span of the Eigenvectors   Determine the span of the eigenvectors of .    We already found the eigenspaces of this matrix:  For , it's .  For , it's .  Put all of those vectors together: We know this set is linearly independent, because of how we made it. So we have three linearly independent vectors, which means that the dimension is . And a three-dimensional span living in has to be all of !   "
},
{
  "id": "def-eigenbasis",
  "level": "2",
  "url": "subsec-eigenbasis.html#def-eigenbasis",
  "type": "Definition",
  "number": "8.2.7",
  "title": "Eigenbasis.",
  "body": " Eigenbasis  Suppose is an matrix. If there is a collection of eigenvectors of that form a basis for , then this basis is called an eigenbasis for .  "
},
{
  "id": "ex-no-eigenbasis",
  "level": "2",
  "url": "subsec-eigenbasis.html#ex-no-eigenbasis",
  "type": "Example",
  "number": "8.2.8",
  "title": "An Eigenbasis Does Not Always Exist.",
  "body": " An Eigenbasis Does Not Always Exist   Let . Can you form an eigenbasis for with eigenvectors of ?    Step 1  Find the eigenvalues.  The matrix is in echelon form, so the determinant is very easy: The eigenvalues are and .    Step 2  Find the eigenspace for .  We subtract along the diagonal, so nothing changes: The second row says that , and is free. Then the first row says that . So the eigenspace is .    Step 3  Find the eigenspace for .  Subtract along the diagonal: The last row says that , and then the second row says that . The first column doesn't have a pivot, so is free. The eigenspace is .    Step 4  What is the span of the eigenvectors? See if you can answer the question before you open this!  The span of the eigenvectors is . There are only two vectors, so it's two-dimensional. It can't be all of ! So no , we cannot form an eigenbasis for .   "
},
{
  "id": "practice-8-2",
  "level": "1",
  "url": "practice-8-2.html",
  "type": "Exercises",
  "number": "8.2.3",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Is There an Eigenbasis?   The matrix has three eigenvalues: , where the eigenvectors are the nonzero vectors in the form , where the eigenvectors are the nonzero vectors in the form , where the eigenvectors are the nonzero vectors in the form     State the eigenspace for each eigenvalue.  Include the zero vector, and each one is just a span: For , it's . For , it's . For , it's .    Can you form an eigenbasis for ?  Yes! Put the three vectors together. They come from different eigenspaces, so they are always linearly independent. Three linearly independent vectors in span all of , so they form an eigenbasis.     How About This One?   The matrix has two eigenvalues. For , the eigenspace is . For , the eigenspace is . Can you form an eigenbasis for ?    No. The span of the eigenvectors is . This is only a plane in , so it's not all of .     Finding the Eigenspaces Yourself   Find a basis for the eigenspace of corresponding to each eigenvalue, and .    For , subtract along the diagonal, and row reduce: Using and : So , and a basis is .  For , subtract along the diagonal: Using : So , and a basis is .        "
},
{
  "id": "prac-8-2-yes",
  "level": "2",
  "url": "practice-8-2.html#prac-8-2-yes",
  "type": "Exercise",
  "number": "8.2.3.1",
  "title": "Is There an Eigenbasis?",
  "body": " Is There an Eigenbasis?   The matrix has three eigenvalues: , where the eigenvectors are the nonzero vectors in the form , where the eigenvectors are the nonzero vectors in the form , where the eigenvectors are the nonzero vectors in the form     State the eigenspace for each eigenvalue.  Include the zero vector, and each one is just a span: For , it's . For , it's . For , it's .    Can you form an eigenbasis for ?  Yes! Put the three vectors together. They come from different eigenspaces, so they are always linearly independent. Three linearly independent vectors in span all of , so they form an eigenbasis.   "
},
{
  "id": "prac-8-2-no",
  "level": "2",
  "url": "practice-8-2.html#prac-8-2-no",
  "type": "Exercise",
  "number": "8.2.3.2",
  "title": "How About This One?",
  "body": " How About This One?   The matrix has two eigenvalues. For , the eigenspace is . For , the eigenspace is . Can you form an eigenbasis for ?    No. The span of the eigenvectors is . This is only a plane in , so it's not all of .   "
},
{
  "id": "prac-8-2-find",
  "level": "2",
  "url": "practice-8-2.html#prac-8-2-find",
  "type": "Exercise",
  "number": "8.2.3.3",
  "title": "Finding the Eigenspaces Yourself.",
  "body": " Finding the Eigenspaces Yourself   Find a basis for the eigenspace of corresponding to each eigenvalue, and .    For , subtract along the diagonal, and row reduce: Using and : So , and a basis is .  For , subtract along the diagonal: Using : So , and a basis is .   "
},
{
  "id": "homework-8-2",
  "level": "1",
  "url": "homework-8-2.html",
  "type": "Exercises",
  "number": "8.2.4",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Bases for Eigenspaces   Find a basis for the eigenspace corresponding to each listed eigenvalue.    ,  For : . For : .    ,  For : . For : . For : .    ,      [C] Finding an Eigenbasis   The eigenvalues of are and .    You may use a calculator (such as Wolfram Alpha) to help with this part. State the eigenspaces corresponding to each eigenvalue. Each answer should be written in the form .  For : . For : .    Do the eigenvectors of form a basis (which would be an eigenbasis) for ? Explain why.  Yes. There are three linearly independent eigenvectors, so they span .     True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    If two eigenvectors of are linearly independent, then they must have different eigenvalues.  False    The zero vector is in every eigenspace.  True    If a matrix has three different real eigenvalues, then its eigenvectors form an eigenbasis for .  True        "
},
{
  "id": "hw-8-2-bases",
  "level": "2",
  "url": "homework-8-2.html#hw-8-2-bases",
  "type": "Exercise",
  "number": "8.2.4.1",
  "title": "Bases for Eigenspaces.",
  "body": " Bases for Eigenspaces   Find a basis for the eigenspace corresponding to each listed eigenvalue.    ,  For : . For : .    ,  For : . For : . For : .    ,    "
},
{
  "id": "hw-8-2-eigenbasis",
  "level": "2",
  "url": "homework-8-2.html#hw-8-2-eigenbasis",
  "type": "Exercise",
  "number": "8.2.4.2",
  "title": "[C] Finding an Eigenbasis.",
  "body": " [C] Finding an Eigenbasis   The eigenvalues of are and .    You may use a calculator (such as Wolfram Alpha) to help with this part. State the eigenspaces corresponding to each eigenvalue. Each answer should be written in the form .  For : . For : .    Do the eigenvectors of form a basis (which would be an eigenbasis) for ? Explain why.  Yes. There are three linearly independent eigenvectors, so they span .   "
},
{
  "id": "hw-8-2-true-false",
  "level": "2",
  "url": "homework-8-2.html#hw-8-2-true-false",
  "type": "Exercise",
  "number": "8.2.4.3",
  "title": "True or False.",
  "body": " True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    If two eigenvectors of are linearly independent, then they must have different eigenvalues.  False    The zero vector is in every eigenspace.  True    If a matrix has three different real eigenvalues, then its eigenvectors form an eigenbasis for .  True   "
},
{
  "id": "subsec-eigen-iterates",
  "level": "1",
  "url": "subsec-eigen-iterates.html",
  "type": "Subsection",
  "number": "8.3.1",
  "title": "Using an Eigenbasis in Iterates of a Linear Transformation",
  "body": " Using an Eigenbasis in Iterates of a Linear Transformation  Having an eigenbasis is super useful! We see how it makes it really easy to do a linear transformation over and over again, like we do with population matrices.    Watch this first. The notes from the video are typed up below.      Setting Up a Population Matrix   Suppose that of juveniles produce offspring each year, of adults produce offspring, and of juveniles survive to adulthood the next year. No adults live beyond 2 years. Find the population matrix. (This is a bit of review from .)    Put the juveniles (J) first and the adults (A) second: The first column tells us what happens with the juveniles. They produce new juveniles, and of them become adults. The second column tells us what happens with the adults. They produce juveniles, and the last entry is , because they all die at the end of the year.    If is the initial population vector and , then the population after years is . We also write this as , which means that we do a total of times:    What if the Starting Vector is an Eigenvector?   Suppose . It turns out that is an eigenvector of with eigenvalue . What is ?    Find .  We know that . You could do the whole computation, but we already know that is an eigenvector! So .    Find .  Plug into . Since is linear, we can bring the outside:     Can you guess what is?  Every time we do , we just multiply by again! So     The point is that iterating a linear transformation is really easy if you start with an eigenvector. But what if you don't? That's where an eigenbasis comes in! We can still do this if we write the starting vector as a linear combination of eigenvectors.   Iterates in Terms of Eigenvectors  Suppose , where are eigenvectors of with corresponding eigenvalues . If , then     Why is This True?   Suppose . Try this on your own first. It's a fun exercise! (The same argument works with more eigenvectors.)    Find .  Linear transformations split up over sums, and we can pull the scalars out. Then use what it means to be an eigenvector:     Find . What is the pattern?  Do the same thing again, starting with what we just found: Each time, we get another on the first term and another on the second term. So .      Summary of Main Ideas    If is an eigenvector, then .  If is a linear combination of eigenvectors, raise each eigenvalue to the th power.  This is much faster than multiplying by the matrix over and over again!       "
},
{
  "id": "video-subsec-eigen-iterates",
  "level": "2",
  "url": "subsec-eigen-iterates.html#video-subsec-eigen-iterates",
  "type": "Figure",
  "number": "8.3.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-juveniles-adults",
  "level": "2",
  "url": "subsec-eigen-iterates.html#ex-juveniles-adults",
  "type": "Example",
  "number": "8.3.2",
  "title": "Setting Up a Population Matrix.",
  "body": " Setting Up a Population Matrix   Suppose that of juveniles produce offspring each year, of adults produce offspring, and of juveniles survive to adulthood the next year. No adults live beyond 2 years. Find the population matrix. (This is a bit of review from .)    Put the juveniles (J) first and the adults (A) second: The first column tells us what happens with the juveniles. They produce new juveniles, and of them become adults. The second column tells us what happens with the adults. They produce juveniles, and the last entry is , because they all die at the end of the year.   "
},
{
  "id": "ex-iterate-eigenvector",
  "level": "2",
  "url": "subsec-eigen-iterates.html#ex-iterate-eigenvector",
  "type": "Example",
  "number": "8.3.3",
  "title": "What if the Starting Vector is an Eigenvector?",
  "body": " What if the Starting Vector is an Eigenvector?   Suppose . It turns out that is an eigenvector of with eigenvalue . What is ?    Find .  We know that . You could do the whole computation, but we already know that is an eigenvector! So .    Find .  Plug into . Since is linear, we can bring the outside:     Can you guess what is?  Every time we do , we just multiply by again! So    "
},
{
  "id": "thm-iterates-eigenbasis",
  "level": "2",
  "url": "subsec-eigen-iterates.html#thm-iterates-eigenbasis",
  "type": "Theorem",
  "number": "8.3.4",
  "title": "Iterates in Terms of Eigenvectors.",
  "body": " Iterates in Terms of Eigenvectors  Suppose , where are eigenvectors of with corresponding eigenvalues . If , then   "
},
{
  "id": "ex-why-iterates",
  "level": "2",
  "url": "subsec-eigen-iterates.html#ex-why-iterates",
  "type": "Example",
  "number": "8.3.5",
  "title": "Why is This True?",
  "body": " Why is This True?   Suppose . Try this on your own first. It's a fun exercise! (The same argument works with more eigenvectors.)    Find .  Linear transformations split up over sums, and we can pull the scalars out. Then use what it means to be an eigenvector:     Find . What is the pattern?  Do the same thing again, starting with what we just found: Each time, we get another on the first term and another on the second term. So .   "
},
{
  "id": "subsec-eigen-population-example",
  "level": "1",
  "url": "subsec-eigen-population-example.html",
  "type": "Subsection",
  "number": "8.3.2",
  "title": "An Example with a Population Matrix",
  "body": " An Example with a Population Matrix  We use the formula from the last page to find the population at any time .    Watch this first. The notes from the video are typed up below.      Video corrections:  At 0:50, the initial population vector should be , since . At 3:13, the second component should be , with a minus sign.    Finding a Formula for the Population   A population of insects made up of juveniles and adults changes over time according to the matrix . The eigenvalues are and , with corresponding eigenvectors and .  Suppose the initial population vector is . Notice that . Find a formula for , the population vector at time .    Step 1  Break it up using linearity.  We could plug right into the formula from the last page, but it's kind of nice to break it up first:     Step 2  Use the fact that and are eigenvectors.   This is a formula for that works for any  . Pretty neat!    Step 3  If you want to, write it as one vector.   Here's a quick way to check it. When , we get , which is .    A real population can't have a negative number of adults! We're just practicing the formula here.    Summary of Main Ideas    Write the starting vector as a linear combination of eigenvectors.  Split it up with linearity, and multiply each eigenvector by its eigenvalue to the th power.  Plug in to check your formula. You should get the starting vector!       "
},
{
  "id": "video-subsec-eigen-population-example",
  "level": "2",
  "url": "subsec-eigen-population-example.html#video-subsec-eigen-population-example",
  "type": "Figure",
  "number": "8.3.6",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-population-formula",
  "level": "2",
  "url": "subsec-eigen-population-example.html#ex-population-formula",
  "type": "Example",
  "number": "8.3.7",
  "title": "Finding a Formula for the Population.",
  "body": " Finding a Formula for the Population   A population of insects made up of juveniles and adults changes over time according to the matrix . The eigenvalues are and , with corresponding eigenvectors and .  Suppose the initial population vector is . Notice that . Find a formula for , the population vector at time .    Step 1  Break it up using linearity.  We could plug right into the formula from the last page, but it's kind of nice to break it up first:     Step 2  Use the fact that and are eigenvectors.   This is a formula for that works for any  . Pretty neat!    Step 3  If you want to, write it as one vector.   Here's a quick way to check it. When , we get , which is .   "
},
{
  "id": "subsec-long-term",
  "level": "1",
  "url": "subsec-long-term.html",
  "type": "Subsection",
  "number": "8.3.3",
  "title": "Long-Term Behavior of a Population Matrix",
  "body": " Long-Term Behavior of a Population Matrix  What happens to a population after a really long time? It turns out that we can answer this just by looking at the eigenvalues and eigenvectors!    Watch this first. The notes from the video are typed up below.      What Happens to the Insects?   In the last example, we found that What happens to the population as goes to infinity?    Step 1  Factor out . What happens to the second term?   As gets larger, becomes a super tiny number. So we can basically start ignoring the second term! For large ,     Step 2  Does the population grow or shrink?  It grows ! As gets larger, becomes a bigger and bigger number, and it goes to infinity.    Step 3  While the population is blowing up, what fraction of it is juveniles, and what fraction is adults?  This is called the population distribution . When we look at proportions, we don't care about the scalar out in front. So we just take the vector , and divide by to turn it into fractions: In the long term, juveniles are about of the population, and adults are about .    Let's take a step back. What really mattered here? It was just , which is . Because was the biggest eigenvalue in magnitude, this term overpowered everything else!   Eigenvalues and Long-Term Behavior  Suppose a population changes over time according to an matrix . The long-term growth rate is given by the dominant eigenvalue  , which is the eigenvalue with the largest magnitude. If , the population explodes (population growth). If , the population goes extinct (population decay). If , the population tends towards a constant value.   The corresponding eigenvector determines the long-term population distribution . To find it, divide by the sum of its entries.    Why Do We Get These Three Cases?   For large , the population looks like for some constant . What happens if ? What if ?    If , then gets tinier and tinier, so it goes to . That's why the population goes extinct.  If , then is always just . So the population tends towards , which doesn't change.      Summary of Main Ideas    The dominant eigenvalue is the one with the largest magnitude. It tells you if the population grows, goes extinct, or tends towards a constant.  The eigenvector for the dominant eigenvalue tells you the long-term distribution. Divide it by the sum of its entries to get fractions.  The other eigenvalues don't matter in the long term.       "
},
{
  "id": "video-subsec-long-term",
  "level": "2",
  "url": "subsec-long-term.html#video-subsec-long-term",
  "type": "Figure",
  "number": "8.3.8",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-long-term-insects",
  "level": "2",
  "url": "subsec-long-term.html#ex-long-term-insects",
  "type": "Example",
  "number": "8.3.9",
  "title": "What Happens to the Insects?",
  "body": " What Happens to the Insects?   In the last example, we found that What happens to the population as goes to infinity?    Step 1  Factor out . What happens to the second term?   As gets larger, becomes a super tiny number. So we can basically start ignoring the second term! For large ,     Step 2  Does the population grow or shrink?  It grows ! As gets larger, becomes a bigger and bigger number, and it goes to infinity.    Step 3  While the population is blowing up, what fraction of it is juveniles, and what fraction is adults?  This is called the population distribution . When we look at proportions, we don't care about the scalar out in front. So we just take the vector , and divide by to turn it into fractions: In the long term, juveniles are about of the population, and adults are about .   "
},
{
  "id": "thm-long-term",
  "level": "2",
  "url": "subsec-long-term.html#thm-long-term",
  "type": "Theorem",
  "number": "8.3.10",
  "title": "Eigenvalues and Long-Term Behavior.",
  "body": " Eigenvalues and Long-Term Behavior  Suppose a population changes over time according to an matrix . The long-term growth rate is given by the dominant eigenvalue  , which is the eigenvalue with the largest magnitude. If , the population explodes (population growth). If , the population goes extinct (population decay). If , the population tends towards a constant value.   The corresponding eigenvector determines the long-term population distribution . To find it, divide by the sum of its entries.  "
},
{
  "id": "ex-why-long-term",
  "level": "2",
  "url": "subsec-long-term.html#ex-why-long-term",
  "type": "Example",
  "number": "8.3.11",
  "title": "Why Do We Get These Three Cases?",
  "body": " Why Do We Get These Three Cases?   For large , the population looks like for some constant . What happens if ? What if ?    If , then gets tinier and tinier, so it goes to . That's why the population goes extinct.  If , then is always just . So the population tends towards , which doesn't change.   "
},
{
  "id": "subsec-long-term-example",
  "level": "1",
  "url": "subsec-long-term-example.html",
  "type": "Subsection",
  "number": "8.3.4",
  "title": "An Example of Finding Long-Term Behavior",
  "body": " An Example of Finding Long-Term Behavior  We put everything together with a new example about students skipping class!    Watch this first. The notes from the video are typed up below.      How Often Does a Student Skip Class?   Suppose that a student attending class today has a chance of skipping the next class, and a student that skipped today has a chance of skipping the next class.    Find a matrix that describes how the probabilities of skipping (S) or attending (A) class change from one day to the next. Try this on your own first!   The first column is for students who skipped today. of them skip again tomorrow, so the left over attend. The second column is for students who attended today. of them skip tomorrow, so the left over attend.    Determine the long-term growth rate of the population.  All we need is the dominant eigenvalue! The eigenvalues are and . The dominant eigenvalue is , so the population tends towards a constant.    Find the long-term proportion of classes skipped by the student.  Now we need the eigenvector for . Subtract along the diagonal, and row reduce: So , and the eigenvectors are the nonzero multiples of . We just need one of them. Multiply by to get whole numbers, which look a little bit better: .  Divide by the sum of the entries, : In the long term, the student skips of the classes , and attends the other .    Here's what is really cool about this. The only things we needed were the eigenvalues and eigenvectors. It didn't even matter what the initial population vector was!    Summary of Main Ideas    To find the long-term growth rate, find the dominant eigenvalue.  To find the long-term distribution, find an eigenvector for the dominant eigenvalue, and divide it by the sum of its entries.  The initial population vector doesn't matter in the long term.       "
},
{
  "id": "video-subsec-long-term-example",
  "level": "2",
  "url": "subsec-long-term-example.html#video-subsec-long-term-example",
  "type": "Figure",
  "number": "8.3.12",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-skipping-class",
  "level": "2",
  "url": "subsec-long-term-example.html#ex-skipping-class",
  "type": "Example",
  "number": "8.3.13",
  "title": "How Often Does a Student Skip Class?",
  "body": " How Often Does a Student Skip Class?   Suppose that a student attending class today has a chance of skipping the next class, and a student that skipped today has a chance of skipping the next class.    Find a matrix that describes how the probabilities of skipping (S) or attending (A) class change from one day to the next. Try this on your own first!   The first column is for students who skipped today. of them skip again tomorrow, so the left over attend. The second column is for students who attended today. of them skip tomorrow, so the left over attend.    Determine the long-term growth rate of the population.  All we need is the dominant eigenvalue! The eigenvalues are and . The dominant eigenvalue is , so the population tends towards a constant.    Find the long-term proportion of classes skipped by the student.  Now we need the eigenvector for . Subtract along the diagonal, and row reduce: So , and the eigenvectors are the nonzero multiples of . We just need one of them. Multiply by to get whole numbers, which look a little bit better: .  Divide by the sum of the entries, : In the long term, the student skips of the classes , and attends the other .   "
},
{
  "id": "practice-8-3",
  "level": "1",
  "url": "practice-8-3.html",
  "type": "Exercises",
  "number": "8.3.5",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Finding a Formula   Suppose is a matrix with two eigenvalues. For , the eigenspace is . For , the eigenspace is . Suppose . Find a formula for .    Write as a linear combination of the eigenvectors.  We need . Solve the augmented matrix: Using : So , and then . That means     Use the eigenvalues to find .  Raise each eigenvalue to the th power: You can leave it like this, or you can write it as one vector:      Growing or Shrinking?   The annual growth of an insect population of juveniles (insects that are less than 1 year old) and adults is modeled by a matrix. The eigenvalues and eigenvectors are given below. Determine if each population will grow, decay, or remain constant long term. Then give the long-term distribution.    with , and with  The dominant eigenvalue is , and . So the population grows . Now use its eigenvector to find the distribution: Long term, of the population is juveniles, and is adults.    with , and with  The dominant eigenvalue is , and . So the population decays . The distribution is Long term, of the population is juveniles, and is adults.        "
},
{
  "id": "prac-8-3-formula",
  "level": "2",
  "url": "practice-8-3.html#prac-8-3-formula",
  "type": "Exercise",
  "number": "8.3.5.1",
  "title": "Finding a Formula.",
  "body": " Finding a Formula   Suppose is a matrix with two eigenvalues. For , the eigenspace is . For , the eigenspace is . Suppose . Find a formula for .    Write as a linear combination of the eigenvectors.  We need . Solve the augmented matrix: Using : So , and then . That means     Use the eigenvalues to find .  Raise each eigenvalue to the th power: You can leave it like this, or you can write it as one vector:    "
},
{
  "id": "prac-8-3-long-term",
  "level": "2",
  "url": "practice-8-3.html#prac-8-3-long-term",
  "type": "Exercise",
  "number": "8.3.5.2",
  "title": "Growing or Shrinking?",
  "body": " Growing or Shrinking?   The annual growth of an insect population of juveniles (insects that are less than 1 year old) and adults is modeled by a matrix. The eigenvalues and eigenvectors are given below. Determine if each population will grow, decay, or remain constant long term. Then give the long-term distribution.    with , and with  The dominant eigenvalue is , and . So the population grows . Now use its eigenvector to find the distribution: Long term, of the population is juveniles, and is adults.    with , and with  The dominant eigenvalue is , and . So the population decays . The distribution is Long term, of the population is juveniles, and is adults.   "
},
{
  "id": "homework-8-3",
  "level": "1",
  "url": "homework-8-3.html",
  "type": "Exercises",
  "number": "8.3.6",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    A Really Big Power   Let , , , and . Given that and are eigenvectors of , answer the following.    Find the corresponding eigenvalues to and .  and    Write as a linear combination of and .     Use the first two parts to quickly find . (You will have expressions like in your answer.)      A Sequence of Vectors   Suppose and are eigenvectors of a matrix . The eigenvalue for is , and the eigenvalue for is . Let and .    Find a formula for in terms of , , and .     Multiply your formula by to show that .      A Formula for the Fibonacci Numbers   Consider . This is the Fibonacci matrix from , in the homework for . You may want to take a moment to review that question before moving on! We saw that if the initial vector is , then where is the th Fibonacci number.    Compute the characteristic polynomial of , and then use the quadratic formula to determine the eigenvalues. If you do this correctly, you should find and . Notice that is the golden ratio!  The characteristic polynomial is .    Two specific eigenvectors corresponding to and are and . (You can find these by hand, so feel free to do it on your own for fun!) Write as a linear combination of and .     Use the results from above to find a formula for .     There is nothing to answer here, we are just making an observation. Look at the second component of . We have derived a formula for the th Fibonacci number!      Rabbits, Rabbits, Rabbits   A population of rabbits is classified into two age groups: baby (or kit) and mature. Each year, of mature rabbits survive, and of baby rabbits survive and become mature rabbits. A mature rabbit produces new baby rabbits (on average) per year, and baby rabbits do not reproduce.    Find a matrix that describes how the rabbit population changes from year to year.  With baby rabbits first and mature rabbits second:    You may use a computer to find the eigenvalues. Find the dominant eigenvalue (the eigenvalue with the largest magnitude). By what factor does the population grow or decline each year?  The dominant eigenvalue is . Long term, the population grows by a factor of each year.    You may use a computer to find the eigenvectors. Find the long-term population distribution.  Half of the rabbits are baby rabbits, and half are mature rabbits.        "
},
{
  "id": "hw-8-3-hundred",
  "level": "2",
  "url": "homework-8-3.html#hw-8-3-hundred",
  "type": "Exercise",
  "number": "8.3.6.1",
  "title": "A Really Big Power.",
  "body": " A Really Big Power   Let , , , and . Given that and are eigenvectors of , answer the following.    Find the corresponding eigenvalues to and .  and    Write as a linear combination of and .     Use the first two parts to quickly find . (You will have expressions like in your answer.)    "
},
{
  "id": "hw-8-3-difference",
  "level": "2",
  "url": "homework-8-3.html#hw-8-3-difference",
  "type": "Exercise",
  "number": "8.3.6.2",
  "title": "A Sequence of Vectors.",
  "body": " A Sequence of Vectors   Suppose and are eigenvectors of a matrix . The eigenvalue for is , and the eigenvalue for is . Let and .    Find a formula for in terms of , , and .     Multiply your formula by to show that .    "
},
{
  "id": "hw-8-3-fibonacci",
  "level": "2",
  "url": "homework-8-3.html#hw-8-3-fibonacci",
  "type": "Exercise",
  "number": "8.3.6.3",
  "title": "A Formula for the Fibonacci Numbers.",
  "body": " A Formula for the Fibonacci Numbers   Consider . This is the Fibonacci matrix from , in the homework for . You may want to take a moment to review that question before moving on! We saw that if the initial vector is , then where is the th Fibonacci number.    Compute the characteristic polynomial of , and then use the quadratic formula to determine the eigenvalues. If you do this correctly, you should find and . Notice that is the golden ratio!  The characteristic polynomial is .    Two specific eigenvectors corresponding to and are and . (You can find these by hand, so feel free to do it on your own for fun!) Write as a linear combination of and .     Use the results from above to find a formula for .     There is nothing to answer here, we are just making an observation. Look at the second component of . We have derived a formula for the th Fibonacci number!    "
},
{
  "id": "hw-8-3-rabbits",
  "level": "2",
  "url": "homework-8-3.html#hw-8-3-rabbits",
  "type": "Exercise",
  "number": "8.3.6.4",
  "title": "Rabbits, Rabbits, Rabbits.",
  "body": " Rabbits, Rabbits, Rabbits   A population of rabbits is classified into two age groups: baby (or kit) and mature. Each year, of mature rabbits survive, and of baby rabbits survive and become mature rabbits. A mature rabbit produces new baby rabbits (on average) per year, and baby rabbits do not reproduce.    Find a matrix that describes how the rabbit population changes from year to year.  With baby rabbits first and mature rabbits second:    You may use a computer to find the eigenvalues. Find the dominant eigenvalue (the eigenvalue with the largest magnitude). By what factor does the population grow or decline each year?  The dominant eigenvalue is . Long term, the population grows by a factor of each year.    You may use a computer to find the eigenvectors. Find the long-term population distribution.  Half of the rabbits are baby rabbits, and half are mature rabbits.   "
},
{
  "id": "subsec-subspace-projection",
  "level": "1",
  "url": "subsec-subspace-projection.html",
  "type": "Subsection",
  "number": "9.1.1",
  "title": "Projecting onto a Subspace",
  "body": " Projecting onto a Subspace  We know how to project a vector onto another vector, or onto a line. Now we learn how to project a vector onto any subspace!    Watch this first. The notes from the video are typed up below.     Why would we want to do this? Here's a quick preview. Suppose we want to solve , where It turns out that this equation is inconsistent, so there are no solutions. But instead of solving it, can we make  close to ? Everything in the form is in the column space of , which is a plane here. So we want to find the point on this plane that is closest to . To do that, we have to know how to project onto a plane! We'll come back to this in .   Projection onto a Subspace  Suppose is a subspace of , and is any orthogonal basis for . Then the projection of a vector onto is    So we project onto each vector in the orthogonal basis, and then we add them all up. This tells us how much of lies in .   Why Does This Give Us the Part in W?   Here's the idea. To make it easier to write out, let's assume the basis is orthonormal. Extend it to an orthonormal basis for all of . How would you write as a linear combination of these vectors?    We know exactly how to do this from ! Look at just the first terms. They only use , which span . So this is the part of that is lying in ! And these terms are exactly .     Projecting onto the xy-Plane   Let . Find the projection of onto the -plane.    Step 1  Find an orthogonal basis for the -plane.  The -plane is all of the points where the -coordinate is . So we can just use the first two standard basis vectors, and . They're actually an orthonormal basis, which is even better, because it makes our computations simpler!    Step 2  Project onto each basis vector, and add them up.   This makes a ton of sense! If I asked you which part of lies in the -plane, you would just make the -coordinate .     A Messier Example   Let Find the projection of onto .    Step 1  Before you do anything else, check that the vectors are orthogonal.  The formula only works with an orthogonal basis! Call the vectors , , and .     We're good!    Step 2  Project onto each vector. These are not unit vectors, so we have to divide by the length squared. Try these on your own, and then check!         Step 3  Add them up.         Summary of Main Ideas    To project onto a subspace, project onto each vector in an orthogonal basis, and add up the results.  Always check that the basis is orthogonal first!  is the part of that lies in .       "
},
{
  "id": "video-subsec-subspace-projection",
  "level": "2",
  "url": "subsec-subspace-projection.html#video-subsec-subspace-projection",
  "type": "Figure",
  "number": "9.1.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-subspace-projection",
  "level": "2",
  "url": "subsec-subspace-projection.html#thm-subspace-projection",
  "type": "Theorem",
  "number": "9.1.2",
  "title": "Projection onto a Subspace.",
  "body": " Projection onto a Subspace  Suppose is a subspace of , and is any orthogonal basis for . Then the projection of a vector onto is   "
},
{
  "id": "ex-why-subspace-projection",
  "level": "2",
  "url": "subsec-subspace-projection.html#ex-why-subspace-projection",
  "type": "Example",
  "number": "9.1.3",
  "title": "Why Does This Give Us the Part in W?",
  "body": " Why Does This Give Us the Part in W?   Here's the idea. To make it easier to write out, let's assume the basis is orthonormal. Extend it to an orthonormal basis for all of . How would you write as a linear combination of these vectors?    We know exactly how to do this from ! Look at just the first terms. They only use , which span . So this is the part of that is lying in ! And these terms are exactly .   "
},
{
  "id": "ex-project-xy-plane",
  "level": "2",
  "url": "subsec-subspace-projection.html#ex-project-xy-plane",
  "type": "Example",
  "number": "9.1.4",
  "title": "Projecting onto the xy-Plane.",
  "body": " Projecting onto the xy-Plane   Let . Find the projection of onto the -plane.    Step 1  Find an orthogonal basis for the -plane.  The -plane is all of the points where the -coordinate is . So we can just use the first two standard basis vectors, and . They're actually an orthonormal basis, which is even better, because it makes our computations simpler!    Step 2  Project onto each basis vector, and add them up.   This makes a ton of sense! If I asked you which part of lies in the -plane, you would just make the -coordinate .   "
},
{
  "id": "ex-project-subspace",
  "level": "2",
  "url": "subsec-subspace-projection.html#ex-project-subspace",
  "type": "Example",
  "number": "9.1.5",
  "title": "A Messier Example.",
  "body": " A Messier Example   Let Find the projection of onto .    Step 1  Before you do anything else, check that the vectors are orthogonal.  The formula only works with an orthogonal basis! Call the vectors , , and .     We're good!    Step 2  Project onto each vector. These are not unit vectors, so we have to divide by the length squared. Try these on your own, and then check!         Step 3  Add them up.      "
},
{
  "id": "subsec-orthogonal-decomposition",
  "level": "1",
  "url": "subsec-orthogonal-decomposition.html",
  "type": "Subsection",
  "number": "9.1.2",
  "title": "Orthogonal Decomposition",
  "body": " Orthogonal Decomposition  We split a vector into two pieces, one that is in a subspace and one that is orthogonal to it. This also tells us how far the vector is from the subspace!    Watch this first. The notes from the video are typed up below.      Orthogonal Decomposition  Let be a subspace of . Then each in can be written uniquely in the form where , and is orthogonal to . We call the error .   Saying that is orthogonal to means that it's orthogonal to every vector in . Here's what this looks like when is a line in , and when is a plane in . It's the same deal both times!   W is a line through the origin. The vector y is projected onto W to get y-hat. The error e goes from the tip of y-hat to the tip of y, and it makes a right angle with W.    W is a plane. The vector y sticks out of the plane. Its projection y-hat lies in the plane. The error e goes from the tip of y-hat straight up to the tip of y, and it makes a right angle with the plane.   Why should be orthogonal to ? The projection is how much of is in . The error is what is left over . So none of is lying in !   The Best Approximation Theorem   is the closest point in to . That is, for any vector in .    Distance to a Subspace  The distance from to is the length of the error:     Finding an Orthogonal Decomposition   Let Find the orthogonal decomposition of with respect to . Then find the closest point in to .    Step 1  What is ?  We already did all of the hard work on the last page! The projection is .    Step 2  What is ?  Since , we can subtract over to the other side:     Step 3  Write out the orthogonal decomposition.   We stop there! Leave it as a sum, so you can see which part is and which part is . If you add them together, you just get back.    Step 4  Find the closest point in to .  The Best Approximation Theorem tells us that it's just the projection, .     Finding the Distance to a Plane   Let . Find the orthogonal decomposition of with respect to the -plane. Then find the distance from to the -plane.    Find the orthogonal decomposition.  We found that . So , and     Find the distance.  The error goes straight up from the -plane, so you should be able to see that its length is just . But let's compute it anyway!       Summary of Main Ideas    , where is in , and is orthogonal to .  is the closest point in to .  The distance from to is .       "
},
{
  "id": "video-subsec-orthogonal-decomposition",
  "level": "2",
  "url": "subsec-orthogonal-decomposition.html#video-subsec-orthogonal-decomposition",
  "type": "Figure",
  "number": "9.1.6",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-orthogonal-decomposition",
  "level": "2",
  "url": "subsec-orthogonal-decomposition.html#thm-orthogonal-decomposition",
  "type": "Theorem",
  "number": "9.1.7",
  "title": "Orthogonal Decomposition.",
  "body": " Orthogonal Decomposition  Let be a subspace of . Then each in can be written uniquely in the form where , and is orthogonal to . We call the error .  "
},
{
  "id": "thm-best-approximation",
  "level": "2",
  "url": "subsec-orthogonal-decomposition.html#thm-best-approximation",
  "type": "Theorem",
  "number": "9.1.8",
  "title": "The Best Approximation Theorem.",
  "body": " The Best Approximation Theorem   is the closest point in to . That is, for any vector in .  "
},
{
  "id": "def-distance-subspace",
  "level": "2",
  "url": "subsec-orthogonal-decomposition.html#def-distance-subspace",
  "type": "Definition",
  "number": "9.1.9",
  "title": "Distance to a Subspace.",
  "body": " Distance to a Subspace  The distance from to is the length of the error:   "
},
{
  "id": "ex-decomposition",
  "level": "2",
  "url": "subsec-orthogonal-decomposition.html#ex-decomposition",
  "type": "Example",
  "number": "9.1.10",
  "title": "Finding an Orthogonal Decomposition.",
  "body": " Finding an Orthogonal Decomposition   Let Find the orthogonal decomposition of with respect to . Then find the closest point in to .    Step 1  What is ?  We already did all of the hard work on the last page! The projection is .    Step 2  What is ?  Since , we can subtract over to the other side:     Step 3  Write out the orthogonal decomposition.   We stop there! Leave it as a sum, so you can see which part is and which part is . If you add them together, you just get back.    Step 4  Find the closest point in to .  The Best Approximation Theorem tells us that it's just the projection, .   "
},
{
  "id": "ex-distance-xy-plane",
  "level": "2",
  "url": "subsec-orthogonal-decomposition.html#ex-distance-xy-plane",
  "type": "Example",
  "number": "9.1.11",
  "title": "Finding the Distance to a Plane.",
  "body": " Finding the Distance to a Plane   Let . Find the orthogonal decomposition of with respect to the -plane. Then find the distance from to the -plane.    Find the orthogonal decomposition.  We found that . So , and     Find the distance.  The error goes straight up from the -plane, so you should be able to see that its length is just . But let's compute it anyway!    "
},
{
  "id": "practice-9-1",
  "level": "1",
  "url": "practice-9-1.html",
  "type": "Exercises",
  "number": "9.1.3",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Finding the Distance to a Subspace   Let and .    Confirm that the vectors spanning are orthogonal.  Call them and . Then .    Compute the projection of onto .  Project onto each vector, and add them up:     Write out the orthogonal decomposition .  The projection is . Then , so Here is in , and is orthogonal to .    Find the distance from to .           "
},
{
  "id": "prac-9-1-distance",
  "level": "2",
  "url": "practice-9-1.html#prac-9-1-distance",
  "type": "Exercise",
  "number": "9.1.3.1",
  "title": "Finding the Distance to a Subspace.",
  "body": " Finding the Distance to a Subspace   Let and .    Confirm that the vectors spanning are orthogonal.  Call them and . Then .    Compute the projection of onto .  Project onto each vector, and add them up:     Write out the orthogonal decomposition .  The projection is . Then , so Here is in , and is orthogonal to .    Find the distance from to .      "
},
{
  "id": "homework-9-1",
  "level": "1",
  "url": "homework-9-1.html",
  "type": "Exercises",
  "number": "9.1.4",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Decomposing a Vector with a Line   Let and . Write as the sum of two orthogonal vectors, one in and one orthogonal to .      Distance to a Subspace   Let and .    Confirm that the vectors spanning are orthogonal.  Their dot product is .    Compute the projection of onto . Use this to write out the orthogonal decomposition, . That is, you must find the vectors and , where is in and is orthogonal to .     Find the distance from to .      The Closest Point   Let , , and . Let .    Find the closest point to in .     Find the distance from to .      True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    For any and any subspace , the vector is orthogonal to .  True    If is already in , then .  False        "
},
{
  "id": "hw-9-1-line",
  "level": "2",
  "url": "homework-9-1.html#hw-9-1-line",
  "type": "Exercise",
  "number": "9.1.4.1",
  "title": "Decomposing a Vector with a Line.",
  "body": " Decomposing a Vector with a Line   Let and . Write as the sum of two orthogonal vectors, one in and one orthogonal to .    "
},
{
  "id": "hw-9-1-distance",
  "level": "2",
  "url": "homework-9-1.html#hw-9-1-distance",
  "type": "Exercise",
  "number": "9.1.4.2",
  "title": "Distance to a Subspace.",
  "body": " Distance to a Subspace   Let and .    Confirm that the vectors spanning are orthogonal.  Their dot product is .    Compute the projection of onto . Use this to write out the orthogonal decomposition, . That is, you must find the vectors and , where is in and is orthogonal to .     Find the distance from to .    "
},
{
  "id": "hw-9-1-closest",
  "level": "2",
  "url": "homework-9-1.html#hw-9-1-closest",
  "type": "Exercise",
  "number": "9.1.4.3",
  "title": "The Closest Point.",
  "body": " The Closest Point   Let , , and . Let .    Find the closest point to in .     Find the distance from to .    "
},
{
  "id": "hw-9-1-true-false",
  "level": "2",
  "url": "homework-9-1.html#hw-9-1-true-false",
  "type": "Exercise",
  "number": "9.1.4.4",
  "title": "True or False.",
  "body": " True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    For any and any subspace , the vector is orthogonal to .  True    If is already in , then .  False   "
},
{
  "id": "subsec-least-squares-intro",
  "level": "1",
  "url": "subsec-least-squares-intro.html",
  "type": "Subsection",
  "number": "9.2.1",
  "title": "Introduction to Least-Squares Approximation",
  "body": " Introduction to Least-Squares Approximation  What do you do when a system has no solution, but you still need an answer? This is a really important application of projections!    Watch this first. The notes from the video are typed up below.      Video correction: At 2:05, the last row should be , not . The row operation should be . There is still no solution!   Is There a Line Through All Three Points?   Consider the points , , and . Determine if there is a line that passes through all three points.    Step 1  Plug each point into to get a system of equations. Then write the augmented matrix.  We're solving for and : Put the coefficients for in the first column, and the coefficients for in the second column. The coefficients for are all .     Step 2  Row reduce it. Is there a solution?   Using and : Using : The last row says , so there is no solution . There is no line that passes through all three points!   The points (1, 0), (2, 1), and (3, 3). They do not lie on one line.     Inconsistent systems come up a lot in applications. When you need a solution and there isn't one, the best you can do is find an that makes as close as possible to . In other words, we want to minimize the distance between and .  In our example, we wanted a line that goes through all three points. We can't have that, but maybe we can get a line that is close to all three points! We measure how far each point is from the line vertically , and we make the sum of the squares of those distances as small as we can. That's why it's called least squares !   The points (1, 0), (2, 1), and (3, 3) with a line that passes close to all of them. A short vertical segment connects each point to the line.    The Least-Squares Solution  If is an matrix and is in , the least-squares solution of is a vector in such that for any in .  The quantity is called the least-squares error .   That was a lot of words and a lot of notation! Here's what it's really saying: makes the distance from to as small as it can possibly be . If has an actual solution, then the error is just .   Two Different b's!  When we look for a line, there are two different 's. The number is the -intercept in , and it's one of the things we're solving for. The vector is the right side of . Don't mix them up!     Summary of Main Ideas    If is inconsistent, we look for the that makes as close as possible to .  This is called the least-squares solution.  We can use this to find the line that best fits a set of points.       "
},
{
  "id": "video-subsec-least-squares-intro",
  "level": "2",
  "url": "subsec-least-squares-intro.html#video-subsec-least-squares-intro",
  "type": "Figure",
  "number": "9.2.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-line-three-points",
  "level": "2",
  "url": "subsec-least-squares-intro.html#ex-line-three-points",
  "type": "Example",
  "number": "9.2.2",
  "title": "Is There a Line Through All Three Points?",
  "body": " Is There a Line Through All Three Points?   Consider the points , , and . Determine if there is a line that passes through all three points.    Step 1  Plug each point into to get a system of equations. Then write the augmented matrix.  We're solving for and : Put the coefficients for in the first column, and the coefficients for in the second column. The coefficients for are all .     Step 2  Row reduce it. Is there a solution?   Using and : Using : The last row says , so there is no solution . There is no line that passes through all three points!   The points (1, 0), (2, 1), and (3, 3). They do not lie on one line.    "
},
{
  "id": "subsec-least-squares-intro-7",
  "level": "2",
  "url": "subsec-least-squares-intro.html#subsec-least-squares-intro-7",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "least squares "
},
{
  "id": "def-least-squares",
  "level": "2",
  "url": "subsec-least-squares-intro.html#def-least-squares",
  "type": "Definition",
  "number": "9.2.3",
  "title": "The Least-Squares Solution.",
  "body": " The Least-Squares Solution  If is an matrix and is in , the least-squares solution of is a vector in such that for any in .  The quantity is called the least-squares error .  "
},
{
  "id": "note-two-bs",
  "level": "2",
  "url": "subsec-least-squares-intro.html#note-two-bs",
  "type": "Note",
  "number": "9.2.4",
  "title": "Two Different b’s!",
  "body": " Two Different b's!  When we look for a line, there are two different 's. The number is the -intercept in , and it's one of the things we're solving for. The vector is the right side of . Don't mix them up!  "
},
{
  "id": "subsec-normal-equations",
  "level": "1",
  "url": "subsec-normal-equations.html",
  "type": "Subsection",
  "number": "9.2.2",
  "title": "Normal Equations for Solving Least Squares",
  "body": " Normal Equations for Solving Least Squares  We know what a least-squares solution is. Now we learn a really nice way to always find it!    Watch this first. The notes from the video are typed up below.     First, let's think about what's happening. For any in , the vector is in the column space of . So we need to find the point in that is closest to . We already know how to find the closest point in a subspace. We project!   The column space of A is drawn as a plane. The vector b sticks out of the plane. Its projection onto the plane is A times x-hat, and the error e goes from the tip of the projection to the tip of b at a right angle.   So is the projection of onto . This makes the error as small as possible.   The Normal Equations  The least-squares solution of satisfies the equation This system of equations is called the normal equations for .   Look at how close this is to ! You just put an on the left of both sides. This should be kind of surprising. It seems kind of random, right? If you're curious, open up the next example to see where it comes from.   Where Do the Normal Equations Come From?   Let . We know that is the projection of onto , so let's label it .    Step 1  Suppose is a column of , and is the error. What is ?  The error is always orthogonal to the space we're projecting onto. And is a column of , so it lives in the column space! That means .  The orthogonal decomposition says that , so . Plug that in to get .    Step 2  This is true for every column of . Write all of these equations as one matrix equation.  Put the columns of into the rows of a matrix. That's just ! Each component of is a column of dotted with , and those are all . So     Step 3  Remember that . Plug it in, and simplify.   These are the normal equations!      Summary of Main Ideas    is the projection of onto .  To find the least-squares solution, solve the normal equations .       "
},
{
  "id": "video-subsec-normal-equations",
  "level": "2",
  "url": "subsec-normal-equations.html#video-subsec-normal-equations",
  "type": "Figure",
  "number": "9.2.5",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-normal-equations",
  "level": "2",
  "url": "subsec-normal-equations.html#thm-normal-equations",
  "type": "Theorem",
  "number": "9.2.6",
  "title": "The Normal Equations.",
  "body": " The Normal Equations  The least-squares solution of satisfies the equation This system of equations is called the normal equations for .  "
},
{
  "id": "ex-why-normal-equations",
  "level": "2",
  "url": "subsec-normal-equations.html#ex-why-normal-equations",
  "type": "Example",
  "number": "9.2.7",
  "title": "Where Do the Normal Equations Come From?",
  "body": " Where Do the Normal Equations Come From?   Let . We know that is the projection of onto , so let's label it .    Step 1  Suppose is a column of , and is the error. What is ?  The error is always orthogonal to the space we're projecting onto. And is a column of , so it lives in the column space! That means .  The orthogonal decomposition says that , so . Plug that in to get .    Step 2  This is true for every column of . Write all of these equations as one matrix equation.  Put the columns of into the rows of a matrix. That's just ! Each component of is a column of dotted with , and those are all . So     Step 3  Remember that . Plug it in, and simplify.   These are the normal equations!   "
},
{
  "id": "subsec-least-squares-example",
  "level": "1",
  "url": "subsec-least-squares-example.html",
  "type": "Subsection",
  "number": "9.2.3",
  "title": "A Least-Squares Example",
  "body": " A Least-Squares Example  Let's go back to our three points, and find the line that is closest to all of them!    Watch this first. The notes from the video are typed up below.     We couldn't find a line through , , and , so now we're going to approximate it. This is the same system as before. The only difference is the order of the variables. This time, is in the first column and is in the second column .   Finding a Least-Squares Solution   Find a least-squares solution to     Step 1  Compute .  The columns of become the rows of :     Step 2  Compute .     Step 3  Solve .  Put on the left of the bar and on the right: Using : Using : Using and : So and . That's the least-squares solution!    Step 4  What was the original question? Find the line that is closest to the three points.  Plug and into :    The points (1, 0), (2, 1), and (3, 3) with the line y = (3\/2)x - 5\/3, which passes close to all of them. A short vertical segment connects each point to the line.       Summary of Main Ideas    Set up , and compute and .  Solve the augmented matrix for .  If you're finding a line, make sure you know which column goes with and which one goes with !       "
},
{
  "id": "video-subsec-least-squares-example",
  "level": "2",
  "url": "subsec-least-squares-example.html#video-subsec-least-squares-example",
  "type": "Figure",
  "number": "9.2.8",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-least-squares",
  "level": "2",
  "url": "subsec-least-squares-example.html#ex-least-squares",
  "type": "Example",
  "number": "9.2.9",
  "title": "Finding a Least-Squares Solution.",
  "body": " Finding a Least-Squares Solution   Find a least-squares solution to     Step 1  Compute .  The columns of become the rows of :     Step 2  Compute .     Step 3  Solve .  Put on the left of the bar and on the right: Using : Using : Using and : So and . That's the least-squares solution!    Step 4  What was the original question? Find the line that is closest to the three points.  Plug and into :    The points (1, 0), (2, 1), and (3, 3) with the line y = (3\/2)x - 5\/3, which passes close to all of them. A short vertical segment connects each point to the line.    "
},
{
  "id": "practice-9-2",
  "level": "1",
  "url": "practice-9-2.html",
  "type": "Exercises",
  "number": "9.2.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    The Line of Best Fit   Find the equation of the least-squares line that best fits the data points , , , and .    Set up the system . Is it consistent?  Plug each point into . With in the first column and in the second column, we get Row reducing shows that this is inconsistent, so no line goes through all of the points. We need least squares!    Compute and .        Solve the normal equations, and write out the line.   When you row reduce this (a calculator is fine here), you get and . So the line is         "
},
{
  "id": "prac-9-2-line",
  "level": "2",
  "url": "practice-9-2.html#prac-9-2-line",
  "type": "Exercise",
  "number": "9.2.4.1",
  "title": "The Line of Best Fit.",
  "body": " The Line of Best Fit   Find the equation of the least-squares line that best fits the data points , , , and .    Set up the system . Is it consistent?  Plug each point into . With in the first column and in the second column, we get Row reducing shows that this is inconsistent, so no line goes through all of the points. We need least squares!    Compute and .        Solve the normal equations, and write out the line.   When you row reduce this (a calculator is fine here), you get and . So the line is    "
},
{
  "id": "homework-9-2",
  "level": "1",
  "url": "homework-9-2.html",
  "type": "Exercises",
  "number": "9.2.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Finding a Least-Squares Solution   Let and .    Write out the normal equations for .     Find the least-squares solution .      A Line Close to Three Points   Consider three points in : , , and . You can use computer software or a calculator (such as Wolfram Alpha) for row reduction and matrix multiplication if you would like, but it's doable by hand. We'll write the line as , so that the -intercept doesn't get mixed up with the vector .    Set up a system of equations to determine if there is a line passing through all three points.     Show that the linear system has no solution.  In echelon form, the last row of the augmented matrix has zeros on the left of the bar and a nonzero number on the right.    Find a least-squares solution of by first finding the normal equations for , and then solving for .  The normal equations are , and .    Use your least-squares solution to find the line closest to passing through all three points.         "
},
{
  "id": "hw-9-2-solution",
  "level": "2",
  "url": "homework-9-2.html#hw-9-2-solution",
  "type": "Exercise",
  "number": "9.2.5.1",
  "title": "Finding a Least-Squares Solution.",
  "body": " Finding a Least-Squares Solution   Let and .    Write out the normal equations for .     Find the least-squares solution .    "
},
{
  "id": "hw-9-2-line",
  "level": "2",
  "url": "homework-9-2.html#hw-9-2-line",
  "type": "Exercise",
  "number": "9.2.5.2",
  "title": "A Line Close to Three Points.",
  "body": " A Line Close to Three Points   Consider three points in : , , and . You can use computer software or a calculator (such as Wolfram Alpha) for row reduction and matrix multiplication if you would like, but it's doable by hand. We'll write the line as , so that the -intercept doesn't get mixed up with the vector .    Set up a system of equations to determine if there is a line passing through all three points.     Show that the linear system has no solution.  In echelon form, the last row of the augmented matrix has zeros on the left of the bar and a nonzero number on the right.    Find a least-squares solution of by first finding the normal equations for , and then solving for .  The normal equations are , and .    Use your least-squares solution to find the line closest to passing through all three points.    "
},
{
  "id": "subsec-orthogonal-matrices",
  "level": "1",
  "url": "subsec-orthogonal-matrices.html",
  "type": "Subsection",
  "number": "9.3.1",
  "title": "Orthogonal Matrices",
  "body": " Orthogonal Matrices  What happens if the columns of a square matrix form an orthonormal set? It makes finding the inverse super easy!    Watch this first. The notes from the video are typed up below.     At the start of the video, I mention the QR factorization. We won't cover that in this course!   What Happens When You Multiply?   Suppose the columns of a matrix form an orthonormal set. What is ?    The columns of become the rows of . So when we multiply, each entry is one of these vectors dotted with another one: When the two vectors are different, we get , because they're orthogonal. Along the diagonal, we get , because they're unit vectors. So we have 's along the diagonal and 's everywhere else. That's the identity matrix! So .     Orthogonal Matrix  A square matrix is called an orthogonal matrix if its columns form an ortho normal set. This is equivalent to That is, .   Be careful, because the language is a little bit confusing! An orthogonal matrix has orthonormal columns. It feels like we should call it an orthonormal matrix, but we don't.   Rotation Matrices   Let . This is the matrix that rotates vectors counterclockwise by .    Show that is an orthogonal matrix.  The columns are orthogonal: And both columns have length , because . So is an orthogonal matrix.    What does do to vectors? Does this make sense?  We can rewrite using and : This rotates vectors clockwise by , so it's the inverse of . But we already knew that, because is an orthogonal matrix!     Reflection Matrices   Let . This reflects vectors over the line .    Is an orthogonal matrix?  Yes! Both columns clearly have length , and their dot product is .    What do you notice about ?  It's the same as ! We know that , so is its own inverse. This makes sense, because if you reflect a vector and then reflect it again, you get back to where you started. Most orthogonal matrices don't do this, but reflections do.      Summary of Main Ideas    An orthogonal matrix is a square matrix whose columns are an ortho normal set.  If is an orthogonal matrix, then . You can find the inverse just by taking the transpose!  Rotation and reflection matrices are orthogonal matrices.       "
},
{
  "id": "video-subsec-orthogonal-matrices",
  "level": "2",
  "url": "subsec-orthogonal-matrices.html#video-subsec-orthogonal-matrices",
  "type": "Figure",
  "number": "9.3.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-qtq",
  "level": "2",
  "url": "subsec-orthogonal-matrices.html#ex-qtq",
  "type": "Example",
  "number": "9.3.2",
  "title": "What Happens When You Multiply?",
  "body": " What Happens When You Multiply?   Suppose the columns of a matrix form an orthonormal set. What is ?    The columns of become the rows of . So when we multiply, each entry is one of these vectors dotted with another one: When the two vectors are different, we get , because they're orthogonal. Along the diagonal, we get , because they're unit vectors. So we have 's along the diagonal and 's everywhere else. That's the identity matrix! So .   "
},
{
  "id": "def-orthogonal-matrix",
  "level": "2",
  "url": "subsec-orthogonal-matrices.html#def-orthogonal-matrix",
  "type": "Definition",
  "number": "9.3.3",
  "title": "Orthogonal Matrix.",
  "body": " Orthogonal Matrix  A square matrix is called an orthogonal matrix if its columns form an ortho normal set. This is equivalent to That is, .  "
},
{
  "id": "ex-rotation-orthogonal",
  "level": "2",
  "url": "subsec-orthogonal-matrices.html#ex-rotation-orthogonal",
  "type": "Example",
  "number": "9.3.4",
  "title": "Rotation Matrices.",
  "body": " Rotation Matrices   Let . This is the matrix that rotates vectors counterclockwise by .    Show that is an orthogonal matrix.  The columns are orthogonal: And both columns have length , because . So is an orthogonal matrix.    What does do to vectors? Does this make sense?  We can rewrite using and : This rotates vectors clockwise by , so it's the inverse of . But we already knew that, because is an orthogonal matrix!   "
},
{
  "id": "ex-reflection-orthogonal",
  "level": "2",
  "url": "subsec-orthogonal-matrices.html#ex-reflection-orthogonal",
  "type": "Example",
  "number": "9.3.5",
  "title": "Reflection Matrices.",
  "body": " Reflection Matrices   Let . This reflects vectors over the line .    Is an orthogonal matrix?  Yes! Both columns clearly have length , and their dot product is .    What do you notice about ?  It's the same as ! We know that , so is its own inverse. This makes sense, because if you reflect a vector and then reflect it again, you get back to where you started. Most orthogonal matrices don't do this, but reflections do.   "
},
{
  "id": "subsec-diagonalization",
  "level": "1",
  "url": "subsec-diagonalization.html",
  "type": "Subsection",
  "number": "9.3.2",
  "title": "Diagonalization of a Matrix",
  "body": " Diagonalization of a Matrix  Taking powers of a matrix usually takes a lot of work. We look at a type of matrix where it's easy, and then we learn how to use it for other matrices too!    Watch this first. The notes from the video are typed up below.     A diagonal matrix has zeros everywhere that's not on the diagonal.   Powers of Diagonal Matrices  If is a diagonal matrix, you can take powers of it by taking powers of the diagonal entries:      Why is it So Easy?   Square the matrix . Try it on your own first!     All of the zeros make everything else disappear! If you keep multiplying, the same thing happens every time. This does not work for matrices that aren't diagonal. For those, you would have to do the matrix multiplication over and over again, which gets a little bit messy.     Taking Powers of a Diagonal Matrix   Suppose . Find and .          Now we learn about diagonal izable matrices, which are not the same thing as diagonal matrices!   Diagonalizable Matrix  An matrix is diagonalizable if there is an invertible matrix and a diagonal matrix such that This is called the diagonalization of .    Powers of Diagonalizable Matrices  If , then .    Why Does This Work?   Use to compute .    Matrix multiplication is associative, so we can move the parentheses around. Group the and the in the middle together. They cancel out! If you keep going, the same thing happens for every power of . For fun, you can try a few more to see the pattern!    Why is this useful? In general, taking powers of a matrix takes a lot of time to compute. But taking powers of is easy, because it's diagonal! So is much quicker than doing from scratch.    Summary of Main Ideas    To take a power of a diagonal matrix, take powers of the diagonal entries.  is diagonalizable if , where is diagonal.        "
},
{
  "id": "video-subsec-diagonalization",
  "level": "2",
  "url": "subsec-diagonalization.html#video-subsec-diagonalization",
  "type": "Figure",
  "number": "9.3.6",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "subsec-diagonalization-4",
  "level": "2",
  "url": "subsec-diagonalization.html#subsec-diagonalization-4",
  "type": "Paragraph (with a defined term)",
  "number": "",
  "title": "",
  "body": "diagonal matrix "
},
{
  "id": "fact-diagonal-powers",
  "level": "2",
  "url": "subsec-diagonalization.html#fact-diagonal-powers",
  "type": "Fact",
  "number": "9.3.7",
  "title": "Powers of Diagonal Matrices.",
  "body": " Powers of Diagonal Matrices  If is a diagonal matrix, you can take powers of it by taking powers of the diagonal entries:    "
},
{
  "id": "ex-why-diagonal-powers",
  "level": "2",
  "url": "subsec-diagonalization.html#ex-why-diagonal-powers",
  "type": "Example",
  "number": "9.3.8",
  "title": "Why is it So Easy?",
  "body": " Why is it So Easy?   Square the matrix . Try it on your own first!     All of the zeros make everything else disappear! If you keep multiplying, the same thing happens every time. This does not work for matrices that aren't diagonal. For those, you would have to do the matrix multiplication over and over again, which gets a little bit messy.   "
},
{
  "id": "ex-diagonal-powers",
  "level": "2",
  "url": "subsec-diagonalization.html#ex-diagonal-powers",
  "type": "Example",
  "number": "9.3.9",
  "title": "Taking Powers of a Diagonal Matrix.",
  "body": " Taking Powers of a Diagonal Matrix   Suppose . Find and .         "
},
{
  "id": "def-diagonalizable",
  "level": "2",
  "url": "subsec-diagonalization.html#def-diagonalizable",
  "type": "Definition",
  "number": "9.3.10",
  "title": "Diagonalizable Matrix.",
  "body": " Diagonalizable Matrix  An matrix is diagonalizable if there is an invertible matrix and a diagonal matrix such that This is called the diagonalization of .  "
},
{
  "id": "fact-diagonalizable-powers",
  "level": "2",
  "url": "subsec-diagonalization.html#fact-diagonalizable-powers",
  "type": "Fact",
  "number": "9.3.11",
  "title": "Powers of Diagonalizable Matrices.",
  "body": " Powers of Diagonalizable Matrices  If , then .  "
},
{
  "id": "ex-why-diagonalizable-powers",
  "level": "2",
  "url": "subsec-diagonalization.html#ex-why-diagonalizable-powers",
  "type": "Example",
  "number": "9.3.12",
  "title": "Why Does This Work?",
  "body": " Why Does This Work?   Use to compute .    Matrix multiplication is associative, so we can move the parentheses around. Group the and the in the middle together. They cancel out! If you keep going, the same thing happens for every power of . For fun, you can try a few more to see the pattern!   "
},
{
  "id": "subsec-computing-diagonalization",
  "level": "1",
  "url": "subsec-computing-diagonalization.html",
  "type": "Subsection",
  "number": "9.3.3",
  "title": "Computing the Diagonalization of a Matrix",
  "body": " Computing the Diagonalization of a Matrix  How do we actually find and ? It uses eigenvalues and eigenvectors!    Watch this first. The notes from the video are typed up below.      Computing the Diagonalization  An matrix is diagonalizable precisely when there is an eigenbasis of for . If are the corresponding eigenvalues, then , where: has the eigenvectors in its columns. has the eigenvalues along its diagonal. is the inverse of .    This might seem kind of random at first! If you're curious about why it works, open up the next example.   Why Does This Work?   We'll show that .    What is ?  When we multiply two matrices, we multiply by each column of the second one. The columns of are eigenvectors, so     What is ?  Multiplying by a diagonal matrix is a pretty nice computation. It just scales each column of by the number in that column of :     Put it together.  They're the same, so . The columns of are a basis, so is invertible. Multiply by on the right of both sides to get !     Not Every Matrix is Diagonalizable  We've already seen that an eigenbasis doesn't always exist. For example, the matrix in doesn't have one. So that matrix is not diagonalizable!    Diagonalizing a Matrix   Compute the diagonalization of . The eigenvalues are and , with corresponding eigenvectors and . Then find a formula for . What is ?    Step 1  Find and .  Most of the hard work is already done for us! Put the eigenvectors into the columns of , and the eigenvalues along the diagonal of :  Order matters! We put in the first column of , so has to go in the first column of . It's fine if you put them in the other order, but then you have to swap them in both matrices.    Step 2  Find .  Use the formula for the inverse of a matrix:     Step 3  Write out the diagonalization.       Step 4  Find a formula for .  We know that . Take powers along the diagonal of , and remember that : We can just leave it like this! The question didn't ask us to write it as one matrix.    Step 5  What is ?  Put in for : Once you have the diagonalization, taking powers is very straightforward!      Summary of Main Ideas    is diagonalizable when it has an eigenbasis for .  Put the eigenvectors in the columns of , and the eigenvalues along the diagonal of , in the same order .  Then find , and write .       "
},
{
  "id": "video-subsec-computing-diagonalization",
  "level": "2",
  "url": "subsec-computing-diagonalization.html#video-subsec-computing-diagonalization",
  "type": "Figure",
  "number": "9.3.13",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-diagonalization",
  "level": "2",
  "url": "subsec-computing-diagonalization.html#thm-diagonalization",
  "type": "Theorem",
  "number": "9.3.14",
  "title": "Computing the Diagonalization.",
  "body": " Computing the Diagonalization  An matrix is diagonalizable precisely when there is an eigenbasis of for . If are the corresponding eigenvalues, then , where: has the eigenvectors in its columns. has the eigenvalues along its diagonal. is the inverse of .   "
},
{
  "id": "ex-why-diagonalization",
  "level": "2",
  "url": "subsec-computing-diagonalization.html#ex-why-diagonalization",
  "type": "Example",
  "number": "9.3.15",
  "title": "Why Does This Work?",
  "body": " Why Does This Work?   We'll show that .    What is ?  When we multiply two matrices, we multiply by each column of the second one. The columns of are eigenvectors, so     What is ?  Multiplying by a diagonal matrix is a pretty nice computation. It just scales each column of by the number in that column of :     Put it together.  They're the same, so . The columns of are a basis, so is invertible. Multiply by on the right of both sides to get !   "
},
{
  "id": "note-not-diagonalizable",
  "level": "2",
  "url": "subsec-computing-diagonalization.html#note-not-diagonalizable",
  "type": "Note",
  "number": "9.3.16",
  "title": "Not Every Matrix is Diagonalizable.",
  "body": " Not Every Matrix is Diagonalizable  We've already seen that an eigenbasis doesn't always exist. For example, the matrix in doesn't have one. So that matrix is not diagonalizable!  "
},
{
  "id": "ex-diagonalize",
  "level": "2",
  "url": "subsec-computing-diagonalization.html#ex-diagonalize",
  "type": "Example",
  "number": "9.3.17",
  "title": "Diagonalizing a Matrix.",
  "body": " Diagonalizing a Matrix   Compute the diagonalization of . The eigenvalues are and , with corresponding eigenvectors and . Then find a formula for . What is ?    Step 1  Find and .  Most of the hard work is already done for us! Put the eigenvectors into the columns of , and the eigenvalues along the diagonal of :  Order matters! We put in the first column of , so has to go in the first column of . It's fine if you put them in the other order, but then you have to swap them in both matrices.    Step 2  Find .  Use the formula for the inverse of a matrix:     Step 3  Write out the diagonalization.       Step 4  Find a formula for .  We know that . Take powers along the diagonal of , and remember that : We can just leave it like this! The question didn't ask us to write it as one matrix.    Step 5  What is ?  Put in for : Once you have the diagonalization, taking powers is very straightforward!   "
},
{
  "id": "practice-9-3",
  "level": "1",
  "url": "practice-9-3.html",
  "type": "Exercises",
  "number": "9.3.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Is It an Orthogonal Matrix?   Determine if each matrix is an orthogonal matrix. If it is, find its inverse.     Yes! The columns are orthogonal, because . They both have length , because . The inverse is just the transpose:      No. The columns are orthogonal, but they both have length . Remember, an orthogonal matrix has to have ortho normal columns!     Diagonalizing a Matrix   Suppose . The eigenvalues are and , with eigenvectors and .    Diagonalize .  Put the eigenvectors into and the eigenvalues into , in the same order: Then use the formula for the inverse of a matrix: So the diagonalization is     Use this to find a formula for .  Just take powers of the diagonal entries of :      Can You Diagonalize It?   Diagonalize the matrix , if possible.    The matrix is in echelon form, so the only eigenvalue is . To find the eigenvectors, subtract along the diagonal: So and is free. The eigenspace is , which is only one-dimensional. We would need two linearly independent eigenvectors to get an eigenbasis for . So this matrix is not diagonalizable .        "
},
{
  "id": "prac-9-3-orthogonal",
  "level": "2",
  "url": "practice-9-3.html#prac-9-3-orthogonal",
  "type": "Exercise",
  "number": "9.3.4.1",
  "title": "Is It an Orthogonal Matrix?",
  "body": " Is It an Orthogonal Matrix?   Determine if each matrix is an orthogonal matrix. If it is, find its inverse.     Yes! The columns are orthogonal, because . They both have length , because . The inverse is just the transpose:      No. The columns are orthogonal, but they both have length . Remember, an orthogonal matrix has to have ortho normal columns!   "
},
{
  "id": "prac-9-3-diagonalize",
  "level": "2",
  "url": "practice-9-3.html#prac-9-3-diagonalize",
  "type": "Exercise",
  "number": "9.3.4.2",
  "title": "Diagonalizing a Matrix.",
  "body": " Diagonalizing a Matrix   Suppose . The eigenvalues are and , with eigenvectors and .    Diagonalize .  Put the eigenvectors into and the eigenvalues into , in the same order: Then use the formula for the inverse of a matrix: So the diagonalization is     Use this to find a formula for .  Just take powers of the diagonal entries of :    "
},
{
  "id": "prac-9-3-not",
  "level": "2",
  "url": "practice-9-3.html#prac-9-3-not",
  "type": "Exercise",
  "number": "9.3.4.3",
  "title": "Can You Diagonalize It?",
  "body": " Can You Diagonalize It?   Diagonalize the matrix , if possible.    The matrix is in echelon form, so the only eigenvalue is . To find the eigenvectors, subtract along the diagonal: So and is free. The eigenspace is , which is only one-dimensional. We would need two linearly independent eigenvectors to get an eigenbasis for . So this matrix is not diagonalizable .   "
},
{
  "id": "homework-9-3",
  "level": "1",
  "url": "homework-9-3.html",
  "type": "Exercises",
  "number": "9.3.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Rotating Around an Axis   Fix any . Let  is a matrix that rotates vectors counterclockwise by around the -axis in .    Confirm that is an orthogonal matrix by checking that the columns are orthogonal to each other and are unit length. You will need to use that .  All three dot products are , and all three lengths are .    Confirm that .      Diagonalizing Matrices   Diagonalize each matrix. (Your answer might look different if you put the eigenvalues in a different order, or if you picked different eigenvectors.)        [C] . The eigenvalues of are . You may use a calculator to compute and to find eigenvectors.      Powers of a Matrix   Suppose , where , , and . Find a formula for , and multiply it out to write it as one matrix.      Back to the Fibonacci Matrix   Recall the Fibonacci matrix from , in the homework for : .    Diagonalize . You can find the eigenvectors and eigenvalues in that homework problem. So the only computation here is finding , which you can use the formula for inverses for.  Use and . Then    Using your answer to the first part, find a formula for . (You can leave your answer as a product of 3 matrices.)  , where        "
},
{
  "id": "hw-9-3-orthogonal",
  "level": "2",
  "url": "homework-9-3.html#hw-9-3-orthogonal",
  "type": "Exercise",
  "number": "9.3.5.1",
  "title": "Rotating Around an Axis.",
  "body": " Rotating Around an Axis   Fix any . Let  is a matrix that rotates vectors counterclockwise by around the -axis in .    Confirm that is an orthogonal matrix by checking that the columns are orthogonal to each other and are unit length. You will need to use that .  All three dot products are , and all three lengths are .    Confirm that .    "
},
{
  "id": "hw-9-3-diagonalize",
  "level": "2",
  "url": "homework-9-3.html#hw-9-3-diagonalize",
  "type": "Exercise",
  "number": "9.3.5.2",
  "title": "Diagonalizing Matrices.",
  "body": " Diagonalizing Matrices   Diagonalize each matrix. (Your answer might look different if you put the eigenvalues in a different order, or if you picked different eigenvectors.)        [C] . The eigenvalues of are . You may use a calculator to compute and to find eigenvectors.    "
},
{
  "id": "hw-9-3-power",
  "level": "2",
  "url": "homework-9-3.html#hw-9-3-power",
  "type": "Exercise",
  "number": "9.3.5.3",
  "title": "Powers of a Matrix.",
  "body": " Powers of a Matrix   Suppose , where , , and . Find a formula for , and multiply it out to write it as one matrix.    "
},
{
  "id": "hw-9-3-fibonacci",
  "level": "2",
  "url": "homework-9-3.html#hw-9-3-fibonacci",
  "type": "Exercise",
  "number": "9.3.5.4",
  "title": "Back to the Fibonacci Matrix.",
  "body": " Back to the Fibonacci Matrix   Recall the Fibonacci matrix from , in the homework for : .    Diagonalize . You can find the eigenvectors and eigenvalues in that homework problem. So the only computation here is finding , which you can use the formula for inverses for.  Use and . Then    Using your answer to the first part, find a formula for . (You can leave your answer as a product of 3 matrices.)  , where   "
},
{
  "id": "subsec-svd",
  "level": "1",
  "url": "subsec-svd.html",
  "type": "Subsection",
  "number": "10.1.1",
  "title": "The Singular Value Decomposition (SVD)",
  "body": " The Singular Value Decomposition (SVD)  We learn how to break any matrix into three pieces that are nice to work with. We're going to focus on the main points, so that we can get to a really important application!    Watch this first. The notes from the video are typed up below.      Video corrections:  On the slide at 4:45, the fourth entry in the last row of should be , not . On the slide at 6:01, the top middle entry of should be , not . The answers don't change!    Singular Values  The singular values of a matrix are the square roots of the eigenvalues of . We call them , and we put them in decreasing order, so is the biggest. That is,    The eigenvalues of are never negative. That's important, because otherwise we couldn't take their square roots! Here are the main things to know. We're going to skip the reasons why they're true, but we do have the tools to show them.   Properties of the Singular Values    The eigenvalues of are never negative, so the singular values are all real numbers.  Eigenvectors of from different eigenspaces are orthogonal.  The number of nonzero singular values is the rank of .  Suppose is an orthonormal basis of eigenvectors of , in the same order as the singular values. If has rank , then is an orthogonal basis for the column space of .      The Singular Value Decomposition  Let be an matrix with rank . Then we can write where: is an matrix with the first singular values of along its main diagonal, and zeros everywhere else. is an orthogonal matrix. is an orthogonal matrix. This is called the singular value decomposition (or SVD ) of .   The most important one to pay attention to is ! It might not be a square matrix, so by the main diagonal, we mean the entries that start at the top left corner and go down to the right.   Where Do U and V Come From?   You won't have to find an SVD from scratch in this course. But if you're curious, what goes in the columns of and ?    The columns of are eigenvectors of , normalized so that they have length . The first column goes with the biggest eigenvalue, and so on. For the first columns of , the th column is . If there are more columns, they are chosen so that is an orthogonal matrix.     Looking at an SVD   Let A singular value decomposition of is , where     What do you notice about these matrices?    is always the same size as . Here, they are both .  and are always orthogonal matrices. You can check this if you want to!  The singular values go along the diagonal of in decreasing order: , , and .      What is the rank of ?  We could find the rank the usual way, but we can figure it out just by looking at the SVD. There are three singular values in , so the rank is . It always works out that way!    What can you say about the eigenvalues of ?  We know that , so . Square each of the singular values: These are the three largest eigenvalues of . That's all we can immediately read off from the SVD.    Are those all of the eigenvalues of ? Think about its size!  Since is , the matrix is . So it has five eigenvalues (counting multiplicity), and we've only found three of them. The other two have to be . That's because has rank , so there are only three nonzero singular values.      Summary of Main Ideas    , where and are orthogonal matrices, and is the same size as .  The number of nonzero singular values in is the rank of .  If you square the singular values, you get eigenvalues of .       "
},
{
  "id": "video-subsec-svd",
  "level": "2",
  "url": "subsec-svd.html#video-subsec-svd",
  "type": "Figure",
  "number": "10.1.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-singular-values",
  "level": "2",
  "url": "subsec-svd.html#def-singular-values",
  "type": "Definition",
  "number": "10.1.2",
  "title": "Singular Values.",
  "body": " Singular Values  The singular values of a matrix are the square roots of the eigenvalues of . We call them , and we put them in decreasing order, so is the biggest. That is,   "
},
{
  "id": "fact-ata",
  "level": "2",
  "url": "subsec-svd.html#fact-ata",
  "type": "Fact",
  "number": "10.1.3",
  "title": "Properties of the Singular Values.",
  "body": " Properties of the Singular Values    The eigenvalues of are never negative, so the singular values are all real numbers.  Eigenvectors of from different eigenspaces are orthogonal.  The number of nonzero singular values is the rank of .  Suppose is an orthonormal basis of eigenvectors of , in the same order as the singular values. If has rank , then is an orthogonal basis for the column space of .    "
},
{
  "id": "thm-svd",
  "level": "2",
  "url": "subsec-svd.html#thm-svd",
  "type": "Theorem",
  "number": "10.1.4",
  "title": "The Singular Value Decomposition.",
  "body": " The Singular Value Decomposition  Let be an matrix with rank . Then we can write where: is an matrix with the first singular values of along its main diagonal, and zeros everywhere else. is an orthogonal matrix. is an orthogonal matrix. This is called the singular value decomposition (or SVD ) of .  "
},
{
  "id": "ex-where-svd",
  "level": "2",
  "url": "subsec-svd.html#ex-where-svd",
  "type": "Example",
  "number": "10.1.5",
  "title": "Where Do U and V Come From?",
  "body": " Where Do U and V Come From?   You won't have to find an SVD from scratch in this course. But if you're curious, what goes in the columns of and ?    The columns of are eigenvectors of , normalized so that they have length . The first column goes with the biggest eigenvalue, and so on. For the first columns of , the th column is . If there are more columns, they are chosen so that is an orthogonal matrix.   "
},
{
  "id": "ex-svd",
  "level": "2",
  "url": "subsec-svd.html#ex-svd",
  "type": "Example",
  "number": "10.1.6",
  "title": "Looking at an SVD.",
  "body": " Looking at an SVD   Let A singular value decomposition of is , where     What do you notice about these matrices?    is always the same size as . Here, they are both .  and are always orthogonal matrices. You can check this if you want to!  The singular values go along the diagonal of in decreasing order: , , and .      What is the rank of ?  We could find the rank the usual way, but we can figure it out just by looking at the SVD. There are three singular values in , so the rank is . It always works out that way!    What can you say about the eigenvalues of ?  We know that , so . Square each of the singular values: These are the three largest eigenvalues of . That's all we can immediately read off from the SVD.    Are those all of the eigenvalues of ? Think about its size!  Since is , the matrix is . So it has five eigenvalues (counting multiplicity), and we've only found three of them. The other two have to be . That's because has rank , so there are only three nonzero singular values.   "
},
{
  "id": "subsec-low-rank",
  "level": "1",
  "url": "subsec-low-rank.html",
  "type": "Subsection",
  "number": "10.1.2",
  "title": "Using the SVD to Find a Low-Rank Approximation of a Matrix",
  "body": " Using the SVD to Find a Low-Rank Approximation of a Matrix  We use the SVD to approximate a matrix with a simpler one. This is really important for compressing data! For big matrices, the ones with a low rank take up a lot less storage.    Watch this first. The notes from the video are typed up below.      The SVD as a Sum of Rank 1 Matrices  If is an matrix with rank , then the SVD of is equivalent to writing as a sum of matrices that each have rank : Here is the th column of , and is the th row of .    Reduced Rank Approximation  If you keep only the first terms of this sum, you get a rank approximation of .   Why do we keep the first terms, and not the last ones? Because the singular values are decreasing! So the terms that we ignore are the ones with the smallest singular values, which matter the least.   Finding a Rank 2 Approximation   We'll use the same matrix from the last page:  Find a rank approximation of .    Step 1  Write out the sum. Which terms do we keep?  The rank of is , so For a rank approximation, we only keep the first two terms.    Step 2  Find each piece in the SVD.  The singular values are along the diagonal of , so and . Take the first two columns of , and the first two rows of . So we have     Step 3  Multiply it out.  This looks kind of funny! But it's just a matrix times a matrix, so we get a matrix. To get the first row, multiply the first entry of by every entry of . Then do the same thing with the other two entries. For example, . We get     Step 4  Add them together. How close is it to ?  The rank approximation is Compare it to the original matrix: They only differ in four entries, the ones in the bottom left. So this is pretty close to , but it only has rank !    Want to see what this looks like with a real picture? Check out the next page, !    Summary of Main Ideas    The SVD lets you write as a sum of rank matrices, .  To get a rank approximation, keep the first terms.  We drop the terms with the smallest singular values, because they matter the least.       "
},
{
  "id": "video-subsec-low-rank",
  "level": "2",
  "url": "subsec-low-rank.html#video-subsec-low-rank",
  "type": "Figure",
  "number": "10.1.7",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "thm-sum-rank-one",
  "level": "2",
  "url": "subsec-low-rank.html#thm-sum-rank-one",
  "type": "Theorem",
  "number": "10.1.8",
  "title": "The SVD as a Sum of Rank 1 Matrices.",
  "body": " The SVD as a Sum of Rank 1 Matrices  If is an matrix with rank , then the SVD of is equivalent to writing as a sum of matrices that each have rank : Here is the th column of , and is the th row of .  "
},
{
  "id": "def-low-rank",
  "level": "2",
  "url": "subsec-low-rank.html#def-low-rank",
  "type": "Definition",
  "number": "10.1.9",
  "title": "Reduced Rank Approximation.",
  "body": " Reduced Rank Approximation  If you keep only the first terms of this sum, you get a rank approximation of .  "
},
{
  "id": "ex-low-rank",
  "level": "2",
  "url": "subsec-low-rank.html#ex-low-rank",
  "type": "Example",
  "number": "10.1.10",
  "title": "Finding a Rank 2 Approximation.",
  "body": " Finding a Rank 2 Approximation   We'll use the same matrix from the last page:  Find a rank approximation of .    Step 1  Write out the sum. Which terms do we keep?  The rank of is , so For a rank approximation, we only keep the first two terms.    Step 2  Find each piece in the SVD.  The singular values are along the diagonal of , so and . Take the first two columns of , and the first two rows of . So we have     Step 3  Multiply it out.  This looks kind of funny! But it's just a matrix times a matrix, so we get a matrix. To get the first row, multiply the first entry of by every entry of . Then do the same thing with the other two entries. For example, . We get     Step 4  Add them together. How close is it to ?  The rank approximation is Compare it to the original matrix: They only differ in four entries, the ones in the bottom left. So this is pretty close to , but it only has rank !   "
},
{
  "id": "subsec-svd-picture",
  "level": "1",
  "url": "subsec-svd-picture.html",
  "type": "Subsection",
  "number": "10.1.3",
  "title": "Optional: Compressing a Picture with the SVD",
  "body": " Optional: Compressing a Picture with the SVD  This page is optional, but it's really fun! We take a photo and compress it, using exactly what we just learned about low-rank approximations.  A black and white picture is just a matrix! Each number in the matrix is one tiny square of the picture, called a pixel. The number says how bright that pixel is, from (black) to (white).  This is a mushroom at Shingletown Gap, a hiking trail near Penn State's University Park campus. The picture is pixels tall and pixels wide, so it's a matrix. That's numbers to store, and this is a small picture!  We can find the SVD of this matrix (with a computer!), and then only keep the first few terms:    Try it! Move the slider to change the rank. What is the lowest rank where you can tell that it's a mushroom? When does it look just as good as the original?    The mushroom at rank 1, 5, 20, 50, and 100, and the original   Six versions of a black and white mushroom photo. Rank 1 is only stripes. Rank 5 is a blurry blob. Rank 20 is clearly a mushroom, but it is fuzzy. Rank 50 and rank 100 look almost the same as the original.     How Much Space Do We Save?   The original picture has numbers. How many do we need for a rank approximation?    How many numbers do we need for just one term, ?  We don't have to store the whole matrix! We just need the singular value, which is number, the vector , which has numbers, and the vector , which has numbers. That's numbers.    How many do we need for rank ?  There are terms, so we need numbers. That's only about of the original!    Does this save space for every matrix?  No! This only helps for big matrices. Look at the matrix from the last page. It has numbers. For the rank approximation, we would store numbers, which is even more than we started with!    Why does this work so well? The singular values are in decreasing order. The first few terms have the biggest singular values, so they give us the main shapes. The later terms have small singular values, and they only add tiny details. If we leave those out, you can barely tell!  Some pictures are harder to compress than others. This tree is in front of the Musser Gap trailhead, which is another hiking trail near campus. It has so many leaves! There's a lot of tiny detail, so it needs a higher rank to look good.   A tree at rank 1, 5, 20, 50, and 100, and the original   Six versions of a black and white photo of a large leafy tree with a picnic table under it. Rank 1 is only stripes. At rank 5, you can only see dark and light patches. At rank 20, you can tell it is a tree, but the leaves are very blurry. The leaves are still fuzzy at rank 50. Rank 100 looks close to the original.      "
},
{
  "id": "fig-svd-mushroom",
  "level": "2",
  "url": "subsec-svd-picture.html#fig-svd-mushroom",
  "type": "Figure",
  "number": "10.1.11",
  "title": "",
  "body": " The mushroom at rank 1, 5, 20, 50, and 100, and the original   Six versions of a black and white mushroom photo. Rank 1 is only stripes. Rank 5 is a blurry blob. Rank 20 is clearly a mushroom, but it is fuzzy. Rank 50 and rank 100 look almost the same as the original.   "
},
{
  "id": "ex-svd-storage",
  "level": "2",
  "url": "subsec-svd-picture.html#ex-svd-storage",
  "type": "Example",
  "number": "10.1.12",
  "title": "How Much Space Do We Save?",
  "body": " How Much Space Do We Save?   The original picture has numbers. How many do we need for a rank approximation?    How many numbers do we need for just one term, ?  We don't have to store the whole matrix! We just need the singular value, which is number, the vector , which has numbers, and the vector , which has numbers. That's numbers.    How many do we need for rank ?  There are terms, so we need numbers. That's only about of the original!    Does this save space for every matrix?  No! This only helps for big matrices. Look at the matrix from the last page. It has numbers. For the rank approximation, we would store numbers, which is even more than we started with!   "
},
{
  "id": "fig-svd-tree",
  "level": "2",
  "url": "subsec-svd-picture.html#fig-svd-tree",
  "type": "Figure",
  "number": "10.1.13",
  "title": "",
  "body": " A tree at rank 1, 5, 20, 50, and 100, and the original   Six versions of a black and white photo of a large leafy tree with a picnic table under it. Rank 1 is only stripes. At rank 5, you can only see dark and light patches. At rank 20, you can tell it is a tree, but the leaves are very blurry. The leaves are still fuzzy at rank 50. Rank 100 looks close to the original.   "
},
{
  "id": "practice-10-1",
  "level": "1",
  "url": "practice-10-1.html",
  "type": "Exercises",
  "number": "10.1.4",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Using an SVD   The factorization below is a singular value decomposition of a matrix , where : Answer these questions without multiplying the three matrices together.    What is the size of ? What is the size of ?  is the same size as , so it's . Then is , so is .    What is the rank of ?  There are two singular values in , so the rank is .    What are all of the eigenvalues of ?  Square the singular values to get and . But is a matrix, so it has three eigenvalues. The rank is only , so the last one is . The eigenvalues are , , and .    Express as a sum of rank matrices. You can leave it as a product of vectors.  Use the columns of and the rows of : Notice that the third row of never shows up!    Find the rank approximation of . Write it as one matrix.  Just keep the first term, and multiply it out: The rows are multiples of each other, so this really does have rank .        "
},
{
  "id": "prac-10-1-svd",
  "level": "2",
  "url": "practice-10-1.html#prac-10-1-svd",
  "type": "Exercise",
  "number": "10.1.4.1",
  "title": "Using an SVD.",
  "body": " Using an SVD   The factorization below is a singular value decomposition of a matrix , where : Answer these questions without multiplying the three matrices together.    What is the size of ? What is the size of ?  is the same size as , so it's . Then is , so is .    What is the rank of ?  There are two singular values in , so the rank is .    What are all of the eigenvalues of ?  Square the singular values to get and . But is a matrix, so it has three eigenvalues. The rank is only , so the last one is . The eigenvalues are , , and .    Express as a sum of rank matrices. You can leave it as a product of vectors.  Use the columns of and the rows of : Notice that the third row of never shows up!    Find the rank approximation of . Write it as one matrix.  Just keep the first term, and multiply it out: The rows are multiples of each other, so this really does have rank .   "
},
{
  "id": "homework-10-1",
  "level": "1",
  "url": "homework-10-1.html",
  "type": "Exercises",
  "number": "10.1.5",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Using an SVD   The factorization given below is a singular value decomposition (SVD) of a matrix , where : Use the SVD to answer the following questions.    Verify that and are orthogonal matrices.  For each matrix, the dot product of any two different columns is , and each column has length .    What is the size of ? What is the size of ?  is , and is .    What is the rank of ?     What are the eigenvalues of ? How do you know that these are all of the eigenvalues (unlike in the video in )? Hint: you must look at the size of .  and . A matrix has at most two eigenvalues, and we found two.    Using the SVD, express as a sum of rank matrices. (You can leave your matrices as a product of column and row vectors.) This part should not involve any computation.     Find the rank approximation of .      Singular Values and the Determinant   Suppose is a square matrix, and is a singular value decomposition of . In this question, you will show that is the product of the singular values of .    If is an orthogonal matrix, then . Take the determinant of both sides, and use the properties of determinants to show that .  , so .    What is ?  is a diagonal matrix here, so its determinant is .    Put these together to find .  , so .        "
},
{
  "id": "hw-10-1-svd",
  "level": "2",
  "url": "homework-10-1.html#hw-10-1-svd",
  "type": "Exercise",
  "number": "10.1.5.1",
  "title": "Using an SVD.",
  "body": " Using an SVD   The factorization given below is a singular value decomposition (SVD) of a matrix , where : Use the SVD to answer the following questions.    Verify that and are orthogonal matrices.  For each matrix, the dot product of any two different columns is , and each column has length .    What is the size of ? What is the size of ?  is , and is .    What is the rank of ?     What are the eigenvalues of ? How do you know that these are all of the eigenvalues (unlike in the video in )? Hint: you must look at the size of .  and . A matrix has at most two eigenvalues, and we found two.    Using the SVD, express as a sum of rank matrices. (You can leave your matrices as a product of column and row vectors.) This part should not involve any computation.     Find the rank approximation of .    "
},
{
  "id": "hw-10-1-determinant",
  "level": "2",
  "url": "homework-10-1.html#hw-10-1-determinant",
  "type": "Exercise",
  "number": "10.1.5.2",
  "title": "Singular Values and the Determinant.",
  "body": " Singular Values and the Determinant   Suppose is a square matrix, and is a singular value decomposition of . In this question, you will show that is the product of the singular values of .    If is an orthogonal matrix, then . Take the determinant of both sides, and use the properties of determinants to show that .  , so .    What is ?  is a diagonal matrix here, so its determinant is .    Put these together to find .  , so .   "
},
{
  "id": "subsec-vector-spaces",
  "level": "1",
  "url": "subsec-vector-spaces.html",
  "type": "Subsection",
  "number": "10.2.1",
  "title": "Vector Spaces",
  "body": " Vector Spaces  This topic is a bit more abstract, so it might seem a little bit weird at first! We've been working with vectors in this whole time. Now we see that other things can be vectors too.    Watch this first. The notes from the video are typed up below.     This is a great time to watch 3Blue1Brown's video on abstract vector spaces . It introduces vector spaces like we do here, but it gives a bit more context!   Vector Space  A vector space is a nonempty set of objects, called vectors , with two operations: we can add vectors together, and we can multiply them by scalars . They have to satisfy these ten axioms for all , , and in , and all scalars and : If and are in , then is also in . (commutative) (associative) There is a zero vector in such that . For each in , there is a vector in such that . If is in and is a scalar, then is also in . (distributive) (distributive) (associative)    That's a lot! We're not going to spend much time analyzing all of these. The goal is just to get some exposure to them. The main thing to notice is that we're using the word vector in a different way than before . Now a vector is just anything that lives in a vector space!  Let's connect this to something very familiar. For any , is a vector space! These are also called Euclidean spaces . The vectors are just our normal vectors.   Checking Some of the Axioms   Verify axioms 1, 4, and 6 for . (All ten are true, but we'll just look at these three.)    Axiom 1  If and are in , is also in ?  Take any two vectors, and add them: This is a vector with components, so it's also in .    Axiom 4  Is there a zero vector?  Yes, it's the vector with all zeros. When you add it to any , you get back.    Axiom 6  If is in and is a scalar, is also in ?  Multiply each component by : This is also in .    This probably seemed a little bit silly, because we already knew all of this! But these things become less obvious in other vector spaces, like the ones on the next page.    Summary of Main Ideas    A vector space is a set of vectors that you can add together and multiply by scalars, where the ten axioms are true.  is a vector space.  A vector doesn't have to be a list of numbers. It's anything that lives in a vector space!       "
},
{
  "id": "video-subsec-vector-spaces",
  "level": "2",
  "url": "subsec-vector-spaces.html#video-subsec-vector-spaces",
  "type": "Figure",
  "number": "10.2.1",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-vector-space",
  "level": "2",
  "url": "subsec-vector-spaces.html#def-vector-space",
  "type": "Definition",
  "number": "10.2.2",
  "title": "Vector Space.",
  "body": " Vector Space  A vector space is a nonempty set of objects, called vectors , with two operations: we can add vectors together, and we can multiply them by scalars . They have to satisfy these ten axioms for all , , and in , and all scalars and : If and are in , then is also in . (commutative) (associative) There is a zero vector in such that . For each in , there is a vector in such that . If is in and is a scalar, then is also in . (distributive) (distributive) (associative)   "
},
{
  "id": "ex-rn-vector-space",
  "level": "2",
  "url": "subsec-vector-spaces.html#ex-rn-vector-space",
  "type": "Example",
  "number": "10.2.3",
  "title": "Checking Some of the Axioms.",
  "body": " Checking Some of the Axioms   Verify axioms 1, 4, and 6 for . (All ten are true, but we'll just look at these three.)    Axiom 1  If and are in , is also in ?  Take any two vectors, and add them: This is a vector with components, so it's also in .    Axiom 4  Is there a zero vector?  Yes, it's the vector with all zeros. When you add it to any , you get back.    Axiom 6  If is in and is a scalar, is also in ?  Multiply each component by : This is also in .   "
},
{
  "id": "subsec-vector-space-examples",
  "level": "1",
  "url": "subsec-vector-space-examples.html",
  "type": "Subsection",
  "number": "10.2.2",
  "title": "Examples of Vector Spaces",
  "body": " Examples of Vector Spaces  So far, the only vector spaces we've looked at are . Now we get to some more interesting ones, where the vectors are matrices and polynomials!    Watch this first. The notes from the video are typed up below.      The Vector Space of 2x2 Matrices  The vector space consists of all matrices: The operations are adding matrices and multiplying a matrix by a scalar.   (The bar means such that. So this says that it's the set of everything in this form, such that all of the entries are real numbers.)   Matrices as Vectors   Think about the vector space .    Give an example of a vector in this vector space.  The matrix is a vector in ! So is any other matrix.    What is the zero vector?  It's the matrix with zeros in every entry, .    Is the sum of two vectors also in the vector space?  Yes! We just add the matrices in the normal way, by adding their entries. That gives us another matrix, which is another vector in .     The Vector Space of Polynomials  The vector space consists of all polynomials with degree at most  :     Polynomials as Vectors   Think about the vector space .    Is a vector in ?  Yes! It has degree .    Is a vector in ?  Yes! It only has degree , but we said at most  . You can write it as .    What is the zero vector?  This is an interesting one! It's the polynomial , which is just . Every vector space has something that we call the zero vector.    How do you add two vectors in ? Try adding and .  Just add the polynomials in the usual way: This is another vector in .    You could go through and check that all ten axioms are true for both of these. That's something you can do for fun if you want to! We're just going to accept that they're vector spaces.    Summary of Main Ideas    In , the vectors are matrices, and the zero vector is the matrix of all zeros.  In , the vectors are polynomials with degree at most , and the zero vector is the polynomial .       "
},
{
  "id": "video-subsec-vector-space-examples",
  "level": "2",
  "url": "subsec-vector-space-examples.html#video-subsec-vector-space-examples",
  "type": "Figure",
  "number": "10.2.4",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-m22",
  "level": "2",
  "url": "subsec-vector-space-examples.html#def-m22",
  "type": "Definition",
  "number": "10.2.5",
  "title": "The Vector Space of 2x2 Matrices.",
  "body": " The Vector Space of 2x2 Matrices  The vector space consists of all matrices: The operations are adding matrices and multiplying a matrix by a scalar.  "
},
{
  "id": "ex-m22",
  "level": "2",
  "url": "subsec-vector-space-examples.html#ex-m22",
  "type": "Example",
  "number": "10.2.6",
  "title": "Matrices as Vectors.",
  "body": " Matrices as Vectors   Think about the vector space .    Give an example of a vector in this vector space.  The matrix is a vector in ! So is any other matrix.    What is the zero vector?  It's the matrix with zeros in every entry, .    Is the sum of two vectors also in the vector space?  Yes! We just add the matrices in the normal way, by adding their entries. That gives us another matrix, which is another vector in .   "
},
{
  "id": "def-p2",
  "level": "2",
  "url": "subsec-vector-space-examples.html#def-p2",
  "type": "Definition",
  "number": "10.2.7",
  "title": "The Vector Space of Polynomials.",
  "body": " The Vector Space of Polynomials  The vector space consists of all polynomials with degree at most  :   "
},
{
  "id": "ex-p2",
  "level": "2",
  "url": "subsec-vector-space-examples.html#ex-p2",
  "type": "Example",
  "number": "10.2.8",
  "title": "Polynomials as Vectors.",
  "body": " Polynomials as Vectors   Think about the vector space .    Is a vector in ?  Yes! It has degree .    Is a vector in ?  Yes! It only has degree , but we said at most  . You can write it as .    What is the zero vector?  This is an interesting one! It's the polynomial , which is just . Every vector space has something that we call the zero vector.    How do you add two vectors in ? Try adding and .  Just add the polynomials in the usual way: This is another vector in .   "
},
{
  "id": "subsec-subspace-definition",
  "level": "1",
  "url": "subsec-subspace-definition.html",
  "type": "Subsection",
  "number": "10.2.3",
  "title": "Definition of a Subspace",
  "body": " Definition of a Subspace  We've been using the word subspace for a while now, for the span of some vectors in . Here we learn what it means for any vector space.    Watch this first. The notes from the video are typed up below.      Subspace  A subspace  of a vector space is a subset of where is a vector space itself.   When we say that is a subset of , we mean that everything in is also in . So a subspace is like a vector space living in a bigger vector space !  Do we have to check all ten axioms to see if something is a subspace? Luckily, no! Some of them are automatically true, just because lives in . It turns out that you only have to check three things.   Criteria for a Subspace  A subset of a vector space is a subspace if all three of these are true: The zero vector of is in . is closed under vector addition . That is, if and are in , then is also in . is closed under scalar multiplication . That is, if is in and is any scalar, then is also in .     Why Only Three?   Look back at the ten axioms in . Which ones do we get for free?      Axioms 2, 3, 7, 8, 9, and 10 are just properties of addition and scalar multiplication. They're true for everything in , so they're true for everything in . We get those for free!  That leaves 1, 4, 5, and 6. But if you think about it carefully, axiom 5 follows from the others. If is in , then axiom 6 says that is in , and that's just .  So we only have to check axioms 4, 1, and 6. Those are the three criteria!      Summary of Main Ideas    A subspace is a vector space living in a bigger vector space.  You only have to check three things: the zero vector, addition, and scalar multiplication.       "
},
{
  "id": "video-subsec-subspace-definition",
  "level": "2",
  "url": "subsec-subspace-definition.html#video-subsec-subspace-definition",
  "type": "Figure",
  "number": "10.2.9",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "def-subspace",
  "level": "2",
  "url": "subsec-subspace-definition.html#def-subspace",
  "type": "Definition",
  "number": "10.2.10",
  "title": "Subspace.",
  "body": " Subspace  A subspace  of a vector space is a subset of where is a vector space itself.  "
},
{
  "id": "thm-subspace-criteria",
  "level": "2",
  "url": "subsec-subspace-definition.html#thm-subspace-criteria",
  "type": "Theorem",
  "number": "10.2.11",
  "title": "Criteria for a Subspace.",
  "body": " Criteria for a Subspace  A subset of a vector space is a subspace if all three of these are true: The zero vector of is in . is closed under vector addition . That is, if and are in , then is also in . is closed under scalar multiplication . That is, if is in and is any scalar, then is also in .   "
},
{
  "id": "ex-why-three",
  "level": "2",
  "url": "subsec-subspace-definition.html#ex-why-three",
  "type": "Example",
  "number": "10.2.12",
  "title": "Why Only Three?",
  "body": " Why Only Three?   Look back at the ten axioms in . Which ones do we get for free?      Axioms 2, 3, 7, 8, 9, and 10 are just properties of addition and scalar multiplication. They're true for everything in , so they're true for everything in . We get those for free!  That leaves 1, 4, 5, and 6. But if you think about it carefully, axiom 5 follows from the others. If is in , then axiom 6 says that is in , and that's just .  So we only have to check axioms 4, 1, and 6. Those are the three criteria!   "
},
{
  "id": "subsec-subspace-examples",
  "level": "1",
  "url": "subsec-subspace-examples.html",
  "type": "Subsection",
  "number": "10.2.4",
  "title": "Examples of Subspaces",
  "body": " Examples of Subspaces  The definition doesn't really make a lot of sense until you see some examples! We go through four of them. Some are subspaces, and some are not.    Watch this first. The notes from the video are typed up below.     Here's something to keep in mind for all of these. To show that something is a subspace, you have to show that the criteria are true for any vectors you could pick. To show that it's not a subspace, you only need one example where something goes wrong!   Vectors Where Both Components are the Same   Show that is a subspace of .    Get a feel for it  What are some of the vectors in ?  Pick some numbers for . You could have , , or .    Criterion 1  Is the zero vector in ?  Yes! We just saw that when , we get .    Criterion 2  Is closed under vector addition? Before you do any math, what do you think?  Take any two vectors in , and add them: The two components are still the same as each other, so the sum is in .    Criterion 3  Is closed under scalar multiplication?  Take any vector in and any scalar : The components are the same, so this is in . All three criteria are true, so  is a subspace of !     Vectors with a 2 in the Second Component   Show that is not a subspace of .    Some of the vectors in are , , and . Is the zero vector in ? Definitely not! There's always a in the second component, so you can never get . The first criterion fails, so is not a subspace .     Diagonal Matrices   Let be the set of all diagonal matrices, . Is a subspace of ?    Criterion 1  Is the zero vector in ?  The zero vector is the zero matrix, . If we make both of the diagonal entries , that's what we get. So yes!    Criterion 2  Is closed under vector addition?   The entries that aren't on the diagonal are still , so the sum is still a diagonal matrix. Yes!    Criterion 3  Is closed under scalar multiplication?   This is still a diagonal matrix. So all three are true, and  is a subspace of .     Matrices with Determinant 0   Let be the set of all matrices where . Is a subspace of ? This is kind of an interesting one!    Criterion 1  Is the zero vector in ?  The zero vector is , and its determinant is . So yes!    Criterion 2  It turns out that is not closed under vector addition. Can you find two matrices in where the sum is not in ? Try to find an example on your own first!  Here's an easy one. Let Both of these have determinant , so they're both in . But when we add them, we get That's the identity matrix, which has determinant . So is not in ! The second criterion fails, so is not a subspace .      Summary of Main Ideas    Check the zero vector first. If it's not in , then you're already done, and is not a subspace!  To show that is a subspace, use any two vectors in , not specific ones.  To show that is not a subspace, you just need one example where a criterion fails.       "
},
{
  "id": "video-subsec-subspace-examples",
  "level": "2",
  "url": "subsec-subspace-examples.html#video-subsec-subspace-examples",
  "type": "Figure",
  "number": "10.2.13",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-subspace-bb",
  "level": "2",
  "url": "subsec-subspace-examples.html#ex-subspace-bb",
  "type": "Example",
  "number": "10.2.14",
  "title": "Vectors Where Both Components are the Same.",
  "body": " Vectors Where Both Components are the Same   Show that is a subspace of .    Get a feel for it  What are some of the vectors in ?  Pick some numbers for . You could have , , or .    Criterion 1  Is the zero vector in ?  Yes! We just saw that when , we get .    Criterion 2  Is closed under vector addition? Before you do any math, what do you think?  Take any two vectors in , and add them: The two components are still the same as each other, so the sum is in .    Criterion 3  Is closed under scalar multiplication?  Take any vector in and any scalar : The components are the same, so this is in . All three criteria are true, so  is a subspace of !   "
},
{
  "id": "ex-subspace-b2",
  "level": "2",
  "url": "subsec-subspace-examples.html#ex-subspace-b2",
  "type": "Example",
  "number": "10.2.15",
  "title": "Vectors with a 2 in the Second Component.",
  "body": " Vectors with a 2 in the Second Component   Show that is not a subspace of .    Some of the vectors in are , , and . Is the zero vector in ? Definitely not! There's always a in the second component, so you can never get . The first criterion fails, so is not a subspace .   "
},
{
  "id": "ex-subspace-diagonal",
  "level": "2",
  "url": "subsec-subspace-examples.html#ex-subspace-diagonal",
  "type": "Example",
  "number": "10.2.16",
  "title": "Diagonal Matrices.",
  "body": " Diagonal Matrices   Let be the set of all diagonal matrices, . Is a subspace of ?    Criterion 1  Is the zero vector in ?  The zero vector is the zero matrix, . If we make both of the diagonal entries , that's what we get. So yes!    Criterion 2  Is closed under vector addition?   The entries that aren't on the diagonal are still , so the sum is still a diagonal matrix. Yes!    Criterion 3  Is closed under scalar multiplication?   This is still a diagonal matrix. So all three are true, and  is a subspace of .   "
},
{
  "id": "ex-subspace-det-zero",
  "level": "2",
  "url": "subsec-subspace-examples.html#ex-subspace-det-zero",
  "type": "Example",
  "number": "10.2.17",
  "title": "Matrices with Determinant 0.",
  "body": " Matrices with Determinant 0   Let be the set of all matrices where . Is a subspace of ? This is kind of an interesting one!    Criterion 1  Is the zero vector in ?  The zero vector is , and its determinant is . So yes!    Criterion 2  It turns out that is not closed under vector addition. Can you find two matrices in where the sum is not in ? Try to find an example on your own first!  Here's an easy one. Let Both of these have determinant , so they're both in . But when we add them, we get That's the identity matrix, which has determinant . So is not in ! The second criterion fails, so is not a subspace .   "
},
{
  "id": "subsec-subspaces-rn",
  "level": "1",
  "url": "subsec-subspaces-rn.html",
  "type": "Subsection",
  "number": "10.2.5",
  "title": "Subspaces of Euclidean Spaces",
  "body": " Subspaces of Euclidean Spaces  What do all of the subspaces of look like? It turns out that we already know!    Watch this first. The notes from the video are typed up below.      Which Planes are Subspaces?   Which planes in are subspaces of ?    What if the plane does not go through the origin?  Then it doesn't contain the zero vector. So we can immediately say that it's not a subspace!    What if the plane does go through the origin?  Now it contains the zero vector. A plane through the origin is also the span of two vectors . We're about to see that this makes it a subspace!   On the left, a plane that sits above the origin and does not go through it. On the right, a plane that goes through the origin.      Subspaces of Rn  If for some vectors in , then is a subspace of .  We also have that every subspace of is in this form. It's always the span of some vectors in .   So the subspaces of are exactly the spans ! This is why it was okay to use the word subspace for a span, all the way back in .   Why is a Span Always a Subspace?   Here's an optional challenge. Check the three criteria for . (The same idea works for more vectors.)      If you make both weights , you get . So the zero vector is in the span.  If you add two linear combinations, you get another linear combination:  If you multiply a linear combination by a scalar, you also get another linear combination:  All three are true, so the span is a subspace!     Is It a Subspace?   Is this set a subspace of ? Here , , and are any real numbers.    If you look at this long enough, you'll see that it's all of the linear combinations of these three vectors. That's just what a span is! So this set is Every span is a subspace, so yes , it's a subspace of . That was pretty quick!      Summary of Main Ideas    Every span of vectors in is a subspace of , and every subspace of is a span.  Lines and planes are only subspaces if they go through the origin.  To show that a set is a subspace of , try to write it as a span!       "
},
{
  "id": "video-subsec-subspaces-rn",
  "level": "2",
  "url": "subsec-subspaces-rn.html#video-subsec-subspaces-rn",
  "type": "Figure",
  "number": "10.2.18",
  "title": "",
  "body": " Watch this first. The notes from the video are typed up below.   "
},
{
  "id": "ex-planes-subspaces",
  "level": "2",
  "url": "subsec-subspaces-rn.html#ex-planes-subspaces",
  "type": "Example",
  "number": "10.2.19",
  "title": "Which Planes are Subspaces?",
  "body": " Which Planes are Subspaces?   Which planes in are subspaces of ?    What if the plane does not go through the origin?  Then it doesn't contain the zero vector. So we can immediately say that it's not a subspace!    What if the plane does go through the origin?  Now it contains the zero vector. A plane through the origin is also the span of two vectors . We're about to see that this makes it a subspace!   On the left, a plane that sits above the origin and does not go through it. On the right, a plane that goes through the origin.    "
},
{
  "id": "thm-subspaces-rn",
  "level": "2",
  "url": "subsec-subspaces-rn.html#thm-subspaces-rn",
  "type": "Theorem",
  "number": "10.2.20",
  "title": "Subspaces of Rn.",
  "body": " Subspaces of Rn  If for some vectors in , then is a subspace of .  We also have that every subspace of is in this form. It's always the span of some vectors in .  "
},
{
  "id": "ex-why-span-subspace",
  "level": "2",
  "url": "subsec-subspaces-rn.html#ex-why-span-subspace",
  "type": "Example",
  "number": "10.2.21",
  "title": "Why is a Span Always a Subspace?",
  "body": " Why is a Span Always a Subspace?   Here's an optional challenge. Check the three criteria for . (The same idea works for more vectors.)      If you make both weights , you get . So the zero vector is in the span.  If you add two linear combinations, you get another linear combination:  If you multiply a linear combination by a scalar, you also get another linear combination:  All three are true, so the span is a subspace!   "
},
{
  "id": "ex-subspace-r4",
  "level": "2",
  "url": "subsec-subspaces-rn.html#ex-subspace-r4",
  "type": "Example",
  "number": "10.2.22",
  "title": "Is It a Subspace?",
  "body": " Is It a Subspace?   Is this set a subspace of ? Here , , and are any real numbers.    If you look at this long enough, you'll see that it's all of the linear combinations of these three vectors. That's just what a span is! So this set is Every span is a subspace, so yes , it's a subspace of . That was pretty quick!   "
},
{
  "id": "practice-10-2",
  "level": "1",
  "url": "practice-10-2.html",
  "type": "Exercises",
  "number": "10.2.6",
  "title": "Practice Problems",
  "body": " Practice Problems   These problems are for practice and are not handed in . Try each one on your own first, and then open the solution to check your work!    Polynomials with Degree at Most 1   Let be the set of all polynomials with degree at most , which is . Determine if is a subspace of .    Is the zero vector in ?  Yes. If and , we get , which is the zero vector.    Is closed under vector addition?   This still has degree at most , so it's in . Yes!    Is closed under scalar multiplication?   This is also in . So yes , is a subspace of .     Invertible Matrices   Let be the set of all matrices that are invertible. Determine if is a subspace of .    Check the zero vector first! Here, , which is not invertible. So the zero vector is not in , and is not a subspace .     Subspaces of the Plane   Determine if each set is a subspace of .     Factor out the and the . Every vector in this set looks like So the set is . Every span is a subspace, so yes !     Every vector in this set looks like . This is a line in the direction of , but it's shifted over so that it goes through . It does not go through the origin, so it doesn't contain the zero vector. It is not a subspace .        "
},
{
  "id": "prac-10-2-p1",
  "level": "2",
  "url": "practice-10-2.html#prac-10-2-p1",
  "type": "Exercise",
  "number": "10.2.6.1",
  "title": "Polynomials with Degree at Most 1.",
  "body": " Polynomials with Degree at Most 1   Let be the set of all polynomials with degree at most , which is . Determine if is a subspace of .    Is the zero vector in ?  Yes. If and , we get , which is the zero vector.    Is closed under vector addition?   This still has degree at most , so it's in . Yes!    Is closed under scalar multiplication?   This is also in . So yes , is a subspace of .   "
},
{
  "id": "prac-10-2-invertible",
  "level": "2",
  "url": "practice-10-2.html#prac-10-2-invertible",
  "type": "Exercise",
  "number": "10.2.6.2",
  "title": "Invertible Matrices.",
  "body": " Invertible Matrices   Let be the set of all matrices that are invertible. Determine if is a subspace of .    Check the zero vector first! Here, , which is not invertible. So the zero vector is not in , and is not a subspace .   "
},
{
  "id": "prac-10-2-plane",
  "level": "2",
  "url": "practice-10-2.html#prac-10-2-plane",
  "type": "Exercise",
  "number": "10.2.6.3",
  "title": "Subspaces of the Plane.",
  "body": " Subspaces of the Plane   Determine if each set is a subspace of .     Factor out the and the . Every vector in this set looks like So the set is . Every span is a subspace, so yes !     Every vector in this set looks like . This is a line in the direction of , but it's shifted over so that it goes through . It does not go through the origin, so it doesn't contain the zero vector. It is not a subspace .   "
},
{
  "id": "homework-10-2",
  "level": "1",
  "url": "homework-10-2.html",
  "type": "Exercises",
  "number": "10.2.7",
  "title": "Homework",
  "body": " Homework   These problems are to be handed in . Be sure to show all your work, including each step of elimination, and clearly indicate your final answer. Only use a calculator or computer algebra system on problems marked with [C].  Final answers are in the back of the book, in , so you can check your work.    Subspaces of Matrices   Determine if each subset below is a subspace of (the vector space of all matrices).     Yes     No, because it does not contain the zero vector.     Writing a Set as a Span   For each set, find vectors so that the set is the span of those vectors. Then explain why this shows that the set is a subspace of .    The set of all vectors in the form , where is any real number  . Every span of vectors in is a subspace of .    The set of all vectors in the form , where and are any real numbers  . Every span of vectors in is a subspace of .     Is It a Subspace?   Determine if each subset below is a subspace of . Justify your answer.    where , , and are any real numbers  Yes, because it is a span.    where and are any real numbers  No, because it does not contain the zero vector.     True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    Every vector space is a subspace of itself.  True    is a subspace of .  False    Every line in is a subspace of .  False        "
},
{
  "id": "hw-10-2-matrices",
  "level": "2",
  "url": "homework-10-2.html#hw-10-2-matrices",
  "type": "Exercise",
  "number": "10.2.7.1",
  "title": "Subspaces of Matrices.",
  "body": " Subspaces of Matrices   Determine if each subset below is a subspace of (the vector space of all matrices).     Yes     No, because it does not contain the zero vector.   "
},
{
  "id": "hw-10-2-span",
  "level": "2",
  "url": "homework-10-2.html#hw-10-2-span",
  "type": "Exercise",
  "number": "10.2.7.2",
  "title": "Writing a Set as a Span.",
  "body": " Writing a Set as a Span   For each set, find vectors so that the set is the span of those vectors. Then explain why this shows that the set is a subspace of .    The set of all vectors in the form , where is any real number  . Every span of vectors in is a subspace of .    The set of all vectors in the form , where and are any real numbers  . Every span of vectors in is a subspace of .   "
},
{
  "id": "hw-10-2-r4",
  "level": "2",
  "url": "homework-10-2.html#hw-10-2-r4",
  "type": "Exercise",
  "number": "10.2.7.3",
  "title": "Is It a Subspace?",
  "body": " Is It a Subspace?   Determine if each subset below is a subspace of . Justify your answer.    where , , and are any real numbers  Yes, because it is a span.    where and are any real numbers  No, because it does not contain the zero vector.   "
},
{
  "id": "hw-10-2-true-false",
  "level": "2",
  "url": "homework-10-2.html#hw-10-2-true-false",
  "type": "Exercise",
  "number": "10.2.7.4",
  "title": "True or False.",
  "body": " True or False   Determine whether each statement is true or false. Explain why in a sentence or two.    Every vector space is a subspace of itself.  True    is a subspace of .  False    Every line in is a subspace of .  False   "
},
{
  "id": "homework-answers",
  "level": "1",
  "url": "homework-answers.html",
  "type": "Appendix",
  "number": "A",
  "title": "Answers to Homework",
  "body": " Answers to Homework  "
},
{
  "id": "back-colophon",
  "level": "1",
  "url": "back-colophon.html",
  "type": "Colophon",
  "number": "",
  "title": "Colophon",
  "body": ""
}
]

var ptx_lunr_idx = lunr(function () {
  this.ref('id')
  this.field('title')
  this.field('body')
  this.metadataWhitelist = ['position']

  ptx_lunr_docs.forEach(function (doc) {
    this.add(doc)
  }, this)
})
