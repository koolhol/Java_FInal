package com.erpsim.stock.dto;

public class ItemPriceDTO {
    private String productCode;
    private String productName;
    private String spec;
    private String brand;
    private Double costPrice;
    private Double salePrice;

    public ItemPriceDTO() {}

    public ItemPriceDTO(String productCode, String productName, String spec, String brand, Double costPrice, Double salePrice) {
        this.productCode = productCode;
        this.productName = productName;
        this.spec = spec;
        this.brand = brand;
        this.costPrice = costPrice;
        this.salePrice = salePrice;
    }

    // getter / setter
    public String getProductCode() { return productCode; }
    public void setProductCode(String productCode) { this.productCode = productCode; }
    public String getProductName() { return productName; }
    public void setProductName(String productName) { this.productName = productName; }
    public String getSpec() { return spec; }
    public void setSpec(String spec) { this.spec = spec; }
    public String getBrand() { return brand; }
    public void setBrand(String brand) { this.brand = brand; }
    public Double getCostPrice() { return costPrice; }
    public void setCostPrice(Double costPrice) { this.costPrice = costPrice; }
    public Double getSalePrice() { return salePrice; }
    public void setSalePrice(Double salePrice) { this.salePrice = salePrice; }
}
