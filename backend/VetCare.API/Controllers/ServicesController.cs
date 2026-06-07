using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using VetCare.Application.DTOs.Services;
using VetCare.Application.Services.Interfaces;
using DomainService = VetCare.Domain.Entities.Service;

namespace VetCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ServicesController : ControllerBase
{
    private readonly IServiceService _serviceService;
    private readonly IMapper _mapper;

    public ServicesController(IServiceService serviceService, IMapper mapper)
    {
        _serviceService = serviceService;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<ServiceDto>>> GetAll()
    {
        try
        {
            var services = await _serviceService.GetAllAsync();
            return Ok(_mapper.Map<IEnumerable<ServiceDto>>(services));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener los servicios.");
        }
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ServiceDto>> GetById(int id)
    {
        try
        {
            var service = await _serviceService.GetByIdAsync(id);

            if (service is null)
            {
                return NotFound("El servicio veterinario no existe.");
            }

            return Ok(_mapper.Map<ServiceDto>(service));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener el servicio.");
        }
    }

    [HttpPost]
    public async Task<ActionResult<ServiceDto>> Create(CreateServiceDto createServiceDto)
    {
        try
        {
            var service = _mapper.Map<DomainService>(createServiceDto);
            var createdService = await _serviceService.CreateAsync(service);
            var serviceDto = _mapper.Map<ServiceDto>(createdService);

            return CreatedAtAction(nameof(GetById), new { id = serviceDto.Id }, serviceDto);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(exception.Message);
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al crear el servicio.");
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, UpdateServiceDto updateServiceDto)
    {
        try
        {
            var service = _mapper.Map<DomainService>(updateServiceDto);
            await _serviceService.UpdateAsync(id, service);

            return NoContent();
        }
        catch (ArgumentException exception)
        {
            return BadRequest(exception.Message);
        }
        catch (InvalidOperationException exception)
        {
            return NotFound(exception.Message);
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al actualizar el servicio.");
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        try
        {
            await _serviceService.DeleteAsync(id);
            return NoContent();
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al eliminar el servicio.");
        }
    }
}
