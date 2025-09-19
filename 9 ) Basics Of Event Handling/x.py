a = range(1,11)
print(type(a))
print(list(a))


# Use of for loop in any sequence like - List, String or tuples ;


# ! For loop with list 


new_list = [ 1 , 2 ,  3 , "Samyak" , "Devesh" , "Hello_World"]

# ? Here if you want each elements of list one by one  in any kind of operation : 

# ** You can use for loop in a list : AS -- 


for i  in new_list : 
    print(i)
 
 
#todo --> Here each element of the list is assigned in "i" ; So when you print i , the loop iterates in the list till it completes all the elements : 


# ! For loop in a string 

string = "Samyak Raj Subedi "

for i in string: 
    print(i) 

#todo --> Here each element of the string is assigned in "i" ; So when you print i , the loop iterates in the string till it completes all the elements or character in a string  : 
#  ! main kura samyak raj ko bich ma bhako space ni print hunxa , space are also kind of character 




#! For loop in tuple : 

tup = (1,2,3,5,7,"samyak")

for i  in tup:
    print(i)

#todo --> Here each element of the tuple is assigned in "i" ; So when you print i , the loop iterates through the tuple till it completes all the elements inside of the tuple   : 

