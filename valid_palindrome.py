def is_palindrone(s):
    r=""
    for c in s:
        r = c +r
    for x in range(0, len(s)):
        if s[x] == r[x]:
            x = True
        else:
            return False
    return x


def optimized_palindrome(s):
    # reverse input str
    # ex: abcd becomes dcba
    t = s[::-1]

    # compare the string to the reversed
    # if the string is the same reversed, return True
    # if string is not a palindrome (not the same backwards) it will return False
    return s == t




if __name__ == "__main__":
    input_string = input("Enter a string to check if it is a palindrome: ")
    print("Original Function: ", is_palindrone(input_string))
    print("Optimized Function: ", optimized_palindrome(input_string))
