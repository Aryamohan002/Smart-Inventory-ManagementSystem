namespace SmartInventory.Models
{
    public class ProductReadDTO
    {
        public int ID { get; set; }
        public string ProductName { get; set; }    
        public int SupplierId {  get; set; }
        public string SupplierName { get; set; }
        public int Quantity {  get; set; }
        public decimal Price {  get; set; }
    }
}
