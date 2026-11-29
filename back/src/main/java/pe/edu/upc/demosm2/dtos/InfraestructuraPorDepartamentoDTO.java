package pe.edu.upc.demosm2.dtos;

public class InfraestructuraPorDepartamentoDTO {
    private String departamento;
    private String tipoZona;
    private Long totalColegios;
    private Long totalAulas;
    private Long capacidadTotal;
    private Double promedioCapacidadPorAula;
    private Double porcentajeCapacidadNacional;

    public String getDepartamento() {
        return departamento;
    }

    public void setDepartamento(String departamento) {
        this.departamento = departamento;
    }

    public String getTipoZona() {
        return tipoZona;
    }

    public void setTipoZona(String tipoZona) {
        this.tipoZona = tipoZona;
    }

    public Long getTotalColegios() {
        return totalColegios;
    }

    public void setTotalColegios(Long totalColegios) {
        this.totalColegios = totalColegios;
    }

    public Long getTotalAulas() {
        return totalAulas;
    }

    public void setTotalAulas(Long totalAulas) {
        this.totalAulas = totalAulas;
    }

    public Long getCapacidadTotal() {
        return capacidadTotal;
    }

    public void setCapacidadTotal(Long capacidadTotal) {
        this.capacidadTotal = capacidadTotal;
    }

    public Double getPromedioCapacidadPorAula() {
        return promedioCapacidadPorAula;
    }

    public void setPromedioCapacidadPorAula(Double promedioCapacidadPorAula) {
        this.promedioCapacidadPorAula = promedioCapacidadPorAula;
    }

    public Double getPorcentajeCapacidadNacional() {
        return porcentajeCapacidadNacional;
    }

    public void setPorcentajeCapacidadNacional(Double porcentajeCapacidadNacional) {
        this.porcentajeCapacidadNacional = porcentajeCapacidadNacional;
    }
}