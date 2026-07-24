const PDFDocument = require('pdfkit');

/**
 * Reusable PDF Invoice compilation service
 */
class PdfService {
  /**
   * Generates a PDF invoice buffer asynchronously
   */
  static async generateInvoicePDF(invoice, booking) {
    return new Promise((resolve, reject) => {
      try {
        const doc = new PDFDocument({ margin: 50 });
        const buffers = [];

        doc.on('data', buffers.push.bind(buffers));
        doc.on('end', () => {
          const pdfBuffer = Buffer.concat(buffers);
          resolve(pdfBuffer);
        });

        // Platform Header Info
        doc
          .fillColor('#1e293b')
          .fontSize(20)
          .text('FixMyRide Roadside Assistance', 50, 50)
          .fontSize(10)
          .text('24/7 National Emergency Rescue Network', 50, 75)
          .text('GSTIN: 22AAAAA0000A1Z5', 50, 90)
          .moveDown();

        // Invoice Metadata Details
        doc
          .fontSize(14)
          .text(`INVOICE: ${invoice.invoiceNumber || 'INV-TEMP'}`, 350, 50, { align: 'right' })
          .fontSize(10)
          .text(`Date: ${new Date(invoice.createdAt || Date.now()).toLocaleDateString()}`, 350, 70, { align: 'right' })
          .text(`Status: ${invoice.paymentStatus || 'Paid'}`, 350, 85, { align: 'right' })
          .moveDown(2);

        // Divider
        doc.moveTo(50, 115).lineTo(550, 115).stroke('#e2e8f0');

        // Customer & Mechanic summaries
        doc
          .fontSize(10)
          .text('BILL TO:', 50, 130)
          .fillColor('#475569')
          .text(`Customer Name: ${invoice.customer?.name || 'Customer Client'}`, 50, 145)
          .text(`Email: ${invoice.customer?.email || 'N/A'}`, 50, 160)
          .moveDown();

        doc
          .fillColor('#1e293b')
          .text('SERVICE PROVIDER:', 300, 130)
          .fillColor('#475569')
          .text(`Mechanic: ${invoice.mechanic?.name || 'Rescue Tech'}`, 300, 145)
          .text(`Booking Reference: #${(booking?._id || 'booking').toString().slice(-6)}`, 300, 160)
          .moveDown(2);

        doc.moveTo(50, 190).lineTo(550, 190).stroke('#e2e8f0');

        // Table Columns headers
        doc
          .fillColor('#1e293b')
          .text('Assistance Details & Services Rendered', 50, 210, { width: 300 })
          .text('Subtotal', 450, 210, { width: 100, align: 'right' })
          .moveDown(0.5);

        doc.moveTo(50, 225).lineTo(550, 225).stroke('#cbd5e1');

        let currentY = 245;
        const items = invoice.items || [{ description: 'Emergency Callout Service', amount: invoice.baseAmount || 85 }];
        
        items.forEach(item => {
          doc
            .fillColor('#475569')
            .text(item.description, 50, currentY, { width: 300 })
            .text(`$${item.amount.toFixed(2)}`, 450, currentY, { width: 100, align: 'right' });
          currentY += 20;
        });

        doc.moveTo(50, currentY).lineTo(550, currentY).stroke('#cbd5e1');
        currentY += 15;

        // Subtotals & Taxes calculation blocks
        doc
          .fillColor('#1e293b')
          .text('Base callout fee:', 300, currentY, { width: 150, align: 'right' })
          .text(`$${(invoice.baseAmount || 85).toFixed(2)}`, 450, currentY, { width: 100, align: 'right' });
        currentY += 15;

        doc
          .text('GST Tax (15%):', 300, currentY, { width: 150, align: 'right' })
          .text(`$${(invoice.taxAmount || 12.75).toFixed(2)}`, 450, currentY, { width: 100, align: 'right' });
        currentY += 20;

        doc.moveTo(350, currentY - 5).lineTo(550, currentY - 5).stroke('#94a3b8');

        doc
          .fontSize(12)
          .text('Total Invoiced:', 300, currentY, { width: 150, align: 'right' })
          .text(`$${(invoice.totalAmount || 97.75).toFixed(2)}`, 450, currentY, { width: 100, align: 'right' });

        currentY += 45;
        
        // QR Code certification validation box
        doc
          .rect(50, currentY, 80, 80)
          .stroke('#94a3b8')
          .fontSize(8)
          .fillColor('#94a3b8')
          .text('SCAN QR CODE\nTO VERIFY INVOICE', 55, currentY + 30, { width: 70, align: 'center' });

        // Footer terms disclaimer
        doc
          .fontSize(9)
          .fillColor('#94a3b8')
          .text('This invoice was generated automatically and marked as settled.', 50, 700, { align: 'center' })
          .text('Thank you for choosing FixMyRide. Safe travels!', 50, 715, { align: 'center' });

        doc.end();
      } catch (err) {
        reject(err);
      }
    });
  }
}

module.exports = PdfService;
