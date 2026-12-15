public class Solution {
    static double calculateDeliveryFee(int orderTotal, int distance) {
        return 0;
    }
    
    public static void main(String... args) {
        double fee = calculateDeliveryFee(
            Integer.parseInt(args[0]),
            Integer.parseInt(args[1])
        );
        System.out.printf("%.2f", fee);
    }
}