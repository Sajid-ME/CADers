#include <stdio.h>
#include <stdlib.h>

int main(){
int n, *ptr;

printf("Enter the number of inputs: ");
scanf("%d", &n);

if(n <= 0){
printf("Invalid number of elements.\n");
return 1;
}

ptr = (int *) malloc(n * sizeof(int));

if(ptr == NULL){
printf("Error: Memory Allocation Failed.");
return 1;
}

for (int i = 0; i < n; i++){
printf("Enter the value: ");
scanf("%d", (ptr+i));
}
int largest = *(ptr+0), smallest = *(ptr+0);
float sum = 0;

for(int i = 0; i < n; i++){

if(*(ptr+i) > largest){
largest = *(ptr+i);}

if(*(ptr+i) < smallest){
smallest = *(ptr+i);
}
sum+= *(ptr+i);
}
float average = sum/n;

printf("\nThe largest number is: %d\n", largest);
printf("The smallest number is: %d\n", smallest);
printf("The average of the numbers is: %.2f\n", average);

free(ptr);

return 0;
}


