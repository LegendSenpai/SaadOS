x=int(input("Enter first number: "))

sign=input("Enter sign (+, -, *, /): ")

y=int(input("Enter second number: "))


if sign=='+':
    print("Result:", x+y)
elif sign=='-':
    print("Result:", x-y)
elif sign=='*':
    print("Result:", x*y)
elif sign=='/':
    if y!=0:
        print("Result:", x/y)
    else:
        print("dumbass bitch you cant do that")