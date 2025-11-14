package com.erpsim.stock.dto;

public final class StockUpdateRequestDto {
    private Integer newQuantity;

    public StockUpdateRequestDto() {}

    public StockUpdateRequestDto(Integer newQuantity) {
        this.newQuantity = newQuantity;
    }

    public Integer getNewQuantity() {
        return newQuantity;
    }

    public void setNewQuantity(Integer newQuantity) {
        this.newQuantity = newQuantity;
    }
}
