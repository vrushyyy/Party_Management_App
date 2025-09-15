import { Component, OnInit } from '@angular/core';
import { PartyService } from '../../services/party.service';
import { ToastrService } from 'ngx-toastr';
import * as bootstrap from 'bootstrap';
import { Router } from '@angular/router';

@Component({
  selector: 'app-party',
  templateUrl: './party.component.html',
  styleUrls: ['./party.component.css']
})
export class PartyComponent implements OnInit {

  newParty: any = { name: '', company_name: '', mobile_no: '', gstin: '', gst_type: 'UnRegistered' };
  parties: any[] = [];
  selectedParty: any = {};

  constructor(
    private partyService: PartyService,
    private toastr: ToastrService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadParties();
  }

  loadParties() {
    this.partyService.getParties().subscribe({
      next: data => this.parties = data,
      error: () => this.toastr.error('Error loading parties ❌')
    });
  }

  addParty() {
    this.partyService.addParty(this.newParty).subscribe({
      next: () => {
        this.loadParties();
        this.newParty = { name: '', company_name: '', mobile_no: '', gstin: '', gst_type: 'UnRegistered' };
        const modalEl = document.getElementById('addModal');
        if (modalEl) bootstrap.Modal.getInstance(modalEl)?.hide();
        this.toastr.success('Party added successfully! ✅');
      },
      error: () => this.toastr.error('Failed to add party ❌')
    });
  }

  editParty(party: any) {
    this.selectedParty = { ...party };
    const modalEl = document.getElementById('editModal');
    if (modalEl) new bootstrap.Modal(modalEl).show();
  }

  updateParty() {
    if (!this.selectedParty?.id) return;
    this.partyService.updateParty(this.selectedParty.id, this.selectedParty).subscribe({
      next: () => {
        this.loadParties();
        const modalEl = document.getElementById('editModal');
        if (modalEl) bootstrap.Modal.getInstance(modalEl)?.hide();
        this.toastr.success('Party updated successfully! ✅');
      },
      error: () => this.toastr.error('Error updating party ❌')
    });
  }

  openDeleteModal(party: any) {
    this.selectedParty = { ...party };
    const modalEl = document.getElementById('deleteModal');
    if (modalEl) new bootstrap.Modal(modalEl).show();
  }

  confirmDelete() {
    if (!this.selectedParty?.id) return;
    this.partyService.deleteParty(this.selectedParty.id).subscribe({
      next: () => {
        this.loadParties();
        const modalEl = document.getElementById('deleteModal');
        if (modalEl) bootstrap.Modal.getInstance(modalEl)?.hide();
        this.toastr.success('Party deleted successfully! ✅');
      },
      error: () => this.toastr.error('Error deleting party ❌')
    });
  }

  logout() {
    localStorage.removeItem('token');
    this.toastr.info('Logged out successfully!');
    this.router.navigate(['/login']);
  }

}
