namespace SmartInventory.Models
{
    public class Product
    {
        public int Id { get; set; }
        public string ProductName { get; set; }
        public int SupplierId { get; set; }
       
        
        public Supplier? Supplier { get; set; }  
         public decimal Price { get; set; }
       public int Quantity {  get; set; }


    }
}
