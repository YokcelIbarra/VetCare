using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using VetCare.Application.DTOs.Owners;
using VetCare.Application.Services.Interfaces;
using VetCare.Domain.Entities;

namespace VetCare.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OwnersController : ControllerBase
{
    private readonly IOwnerService _ownerService;
    private readonly IMapper _mapper;

    public OwnersController(IOwnerService ownerService, IMapper mapper)
    {
        _ownerService = ownerService;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<IEnumerable<OwnerDto>>> GetAll()
    {
        try
        {
            var owners = await _ownerService.GetAllAsync();
            return Ok(_mapper.Map<IEnumerable<OwnerDto>>(owners));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener los propietarios.");
        }
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<OwnerDto>> GetById(int id)
    {
        try
        {
            var owner = await _ownerService.GetByIdAsync(id);

            if (owner is null)
            {
                return NotFound("El propietario no existe.");
            }

            return Ok(_mapper.Map<OwnerDto>(owner));
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al obtener el propietario.");
        }
    }

    [HttpPost]
    public async Task<ActionResult<OwnerDto>> Create(CreateOwnerDto createOwnerDto)
    {
        try
        {
            var owner = _mapper.Map<Owner>(createOwnerDto);
            var createdOwner = await _ownerService.CreateAsync(owner);
            var ownerDto = _mapper.Map<OwnerDto>(createdOwner);

            return CreatedAtAction(nameof(GetById), new { id = ownerDto.Id }, ownerDto);
        }
        catch (ArgumentException exception)
        {
            return BadRequest(exception.Message);
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al crear el propietario.");
        }
    }

    [HttpPut("{id:int}")]
    public async Task<IActionResult> Update(int id, UpdateOwnerDto updateOwnerDto)
    {
        try
        {
            var owner = _mapper.Map<Owner>(updateOwnerDto);
            await _ownerService.UpdateAsync(id, owner);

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
            return StatusCode(500, "Ocurrio un error al actualizar el propietario.");
        }
    }

    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id)
    {
        try
        {
            await _ownerService.DeleteAsync(id);
            return NoContent();
        }
        catch
        {
            return StatusCode(500, "Ocurrio un error al eliminar el propietario.");
        }
    }
}
